<script lang="ts">
	import { onMount } from 'svelte';
	import { Maximize2, Minus, Plus } from '@lucide/svelte';
	import { getProgressStore } from '../app/progress.svelte';
	import { theme, type ThemeMode } from '../app/theme.svelte';
	import { phases, skillNodes } from '../data/skillTreeData';
	import NodeDetailsPanel from './NodeDetailsPanel.svelte';
	import SkillNode from './SkillNode.svelte';

	interface Props {
		onNodeClick?: (nodeId: string) => void;
		selectedNodeId?: string;
	}

	const { onNodeClick, selectedNodeId }: Props = $props();
	const progress = getProgressStore();

	const NODE_SIZE = 128;
	const MIN_ZOOM = 0.32;
	const MAX_ZOOM = 1.6;

	let viewport = $state<HTMLDivElement>();
	let canvas = $state<HTMLCanvasElement>();
	let size = $state({ width: 0, height: 0 });
	let zoom = $state(0.8);
	let pan = $state({ x: 32, y: 32 });
	let dragging = $state(false);
	let dragStart = { x: 0, y: 0 };
	let hoveredNodeId = $state<string | null>(null);
	let inspectedNodeId = $state<string | null>(null);
	let didFit = false;

	const activeNodeId = $derived(inspectedNodeId ?? hoveredNodeId);
	const activeNode = $derived(
		activeNodeId ? (skillNodes.find((node) => node.id === activeNodeId) ?? null) : null
	);

	const phaseStats = $derived(
		phases.map((phase) => {
			const phaseNodes = skillNodes.filter((node) => node.phase === phase.id);
			const completed = phaseNodes.filter((node) => {
				const status = progress.statusFor(node.id);
				return status === 'completed' || status === 'mastered';
			}).length;
			return { phase, completed, total: phaseNodes.length };
		})
	);

	const bounds = {
		minX: Math.min(...skillNodes.map((node) => node.position.x)),
		maxX: Math.max(...skillNodes.map((node) => node.position.x)) + NODE_SIZE,
		minY: Math.min(...skillNodes.map((node) => node.position.y)),
		maxY: Math.max(...skillNodes.map((node) => node.position.y)) + NODE_SIZE
	};

	function draw(
		dimensions: { width: number; height: number },
		currentZoom: number,
		currentPan: { x: number; y: number },
		items: typeof progress.items,
		mode: ThemeMode
	) {
		if (!canvas || dimensions.width === 0 || dimensions.height === 0) return;

		const dpr = window.devicePixelRatio || 1;
		const width = Math.round(dimensions.width * dpr);
		const height = Math.round(dimensions.height * dpr);

		if (canvas.width !== width || canvas.height !== height) {
			canvas.width = width;
			canvas.height = height;
		}

		const context = canvas.getContext('2d');
		if (!context) return;

		context.setTransform(dpr, 0, 0, dpr, 0, 0);
		context.clearRect(0, 0, dimensions.width, dimensions.height);
		context.save();
		context.translate(currentPan.x, currentPan.y);
		context.scale(currentZoom, currentZoom);

		const accent =
			getComputedStyle(canvas).getPropertyValue('--accent').trim() ||
			(mode === 'light' ? '#0f766e' : '#67e8f9');
		const muted =
			getComputedStyle(canvas).getPropertyValue('--border-strong').trim() ||
			(mode === 'light' ? '#94a3a3' : '#9ca3af');

		for (const node of skillNodes) {
			for (const dependencyId of node.dependencies) {
				const dependency = skillNodes.find((candidate) => candidate.id === dependencyId);
				if (!dependency) continue;

				const dependencyProgress = items.find((item) => item.nodeId === dependencyId);
				const unlocked =
					dependencyProgress?.status === 'completed' || dependencyProgress?.status === 'mastered';

				context.beginPath();
				context.moveTo(
					dependency.position.x + NODE_SIZE / 2,
					dependency.position.y + NODE_SIZE / 2
				);
				context.lineTo(node.position.x + NODE_SIZE / 2, node.position.y + NODE_SIZE / 2);
				context.lineWidth = unlocked ? 2 : 1;
				context.globalAlpha = unlocked ? 0.55 : 0.18;
				context.strokeStyle = unlocked ? accent : muted;
				context.stroke();

				if (unlocked) {
					context.globalAlpha = 0.16;
					context.lineWidth = 6;
					context.stroke();
				}

				context.globalAlpha = 1;
			}
		}

		context.restore();
	}

	$effect(() => {
		const dimensions = size;
		const currentZoom = zoom;
		const currentPan = pan;
		const items = progress.items;
		const mode = theme.mode;
		draw(dimensions, currentZoom, currentPan, items, mode);
	});

	function fitView(width = size.width, height = size.height) {
		if (width === 0 || height === 0) return;

		const padding = 56;
		const sceneWidth = bounds.maxX - bounds.minX;
		const sceneHeight = bounds.maxY - bounds.minY;
		const nextZoom = Math.min(
			Math.max(
				Math.min((width - padding * 2) / sceneWidth, (height - padding * 2) / sceneHeight),
				MIN_ZOOM
			),
			MAX_ZOOM
		);

		zoom = nextZoom;
		pan = {
			x: padding - bounds.minX * nextZoom,
			y: padding - bounds.minY * nextZoom
		};
	}

	function zoomAt(pointerX: number, pointerY: number, factor: number) {
		const nextZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom * factor));
		const ratio = nextZoom / zoom;

		pan = {
			x: pointerX - (pointerX - pan.x) * ratio,
			y: pointerY - (pointerY - pan.y) * ratio
		};
		zoom = nextZoom;
	}

	function zoomFromCenter(factor: number) {
		zoomAt(size.width / 2, size.height / 2, factor);
	}

	function handleWheel(event: WheelEvent) {
		if (!viewport) return;
		event.preventDefault();

		const rect = viewport.getBoundingClientRect();
		const pointerX = event.clientX - rect.left;
		const pointerY = event.clientY - rect.top;
		zoomAt(pointerX, pointerY, event.deltaY > 0 ? 0.9 : 1.1);
	}

	function handlePointerDown(event: PointerEvent) {
		if (event.button !== 0) return;
		const target = event.currentTarget as HTMLCanvasElement;
		target.setPointerCapture(event.pointerId);
		dragging = true;
		dragStart = { x: event.clientX - pan.x, y: event.clientY - pan.y };
	}

	function handlePointerMove(event: PointerEvent) {
		if (!dragging) return;
		pan = { x: event.clientX - dragStart.x, y: event.clientY - dragStart.y };
	}

	function handlePointerUp(event: PointerEvent) {
		if (!dragging) return;
		dragging = false;
		const target = event.currentTarget as HTMLCanvasElement;
		if (target.hasPointerCapture(event.pointerId)) target.releasePointerCapture(event.pointerId);
	}

	function handleNodeClick(nodeId: string) {
		const status = progress.statusFor(nodeId);
		if (status === 'locked') {
			inspectedNodeId = nodeId;
			return;
		}

		inspectedNodeId = null;
		onNodeClick?.(nodeId);
	}

	function closeDetails() {
		inspectedNodeId = null;
		hoveredNodeId = null;
	}

	onMount(() => {
		if (!viewport) return;

		const observer = new ResizeObserver((entries) => {
			const entry = entries[0];
			if (!entry) return;
			const { width, height } = entry.contentRect;
			size = { width, height };

			if (!didFit && width > 0 && height > 0) {
				didFit = true;
				fitView(width, height);
			}
		});

		observer.observe(viewport);
		viewport.addEventListener('wheel', handleWheel, { passive: false });

		return () => {
			observer.disconnect();
			viewport?.removeEventListener('wheel', handleWheel);
		};
	});
</script>

<div class="c-skill-tree">
	<div class="c-skill-tree__toolbar">
		<ul class="c-skill-tree__phases" aria-label="Curriculum phases">
			{#each phaseStats as { phase, completed, total } (phase.id)}
				<li class="c-phase-chip">
					<span class="c-phase__dot" style={`--phase-color: ${phase.color}`} aria-hidden="true"
					></span>
					<span>
						<strong>Phase {phase.id}</strong>
						<small>{completed}/{total} · {phase.title}</small>
					</span>
				</li>
			{/each}
		</ul>

		<div class="c-skill-tree__controls">
			<span class="c-skill-tree__hint">Drag to pan · scroll to zoom</span>
			<button
				type="button"
				class="c-icon-button"
				onclick={() => zoomFromCenter(1.2)}
				aria-label="Zoom in"
			>
				<Plus size={17} aria-hidden="true" />
			</button>
			<button
				type="button"
				class="c-icon-button"
				onclick={() => zoomFromCenter(1 / 1.2)}
				aria-label="Zoom out"
			>
				<Minus size={17} aria-hidden="true" />
			</button>
			<button
				type="button"
				class="c-icon-button"
				onclick={() => fitView()}
				aria-label="Fit skill tree"
				title="Fit skill tree"
			>
				<Maximize2 size={16} aria-hidden="true" />
			</button>
		</div>
	</div>

	<div class="c-skill-tree__viewport" class:is-dragging={dragging} bind:this={viewport}>
		<canvas
			bind:this={canvas}
			class="c-skill-tree__canvas"
			aria-hidden="true"
			onpointerdown={handlePointerDown}
			onpointermove={handlePointerMove}
			onpointerup={handlePointerUp}
			onpointercancel={handlePointerUp}
		></canvas>

		<div
			class="c-skill-tree__nodes"
			style={`transform: translate(${pan.x}px, ${pan.y}px) scale(${zoom});`}
		>
			{#each skillNodes as node (node.id)}
				{@const item = progress.items.find((entry) => entry.nodeId === node.id)}
				<div
					class="c-skill-tree__node-wrap"
					onmouseenter={() => (hoveredNodeId = node.id)}
					onmouseleave={() => (hoveredNodeId = null)}
					role="presentation"
				>
					<SkillNode
						{node}
						status={item?.status ?? 'locked'}
						progress={item?.progress ?? 0}
						highlighted={selectedNodeId === node.id || inspectedNodeId === node.id}
						onclick={() => handleNodeClick(node.id)}
					/>
				</div>
			{/each}
		</div>

		{#if activeNode}
			<NodeDetailsPanel
				node={activeNode}
				status={progress.statusFor(activeNode.id)}
				onClose={closeDetails}
			/>
		{/if}
	</div>
</div>
