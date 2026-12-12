<script lang="ts">
	import {
		Celebration,
		RustLessonModal,
		SkillTree,
		Workspace,
		getProgressStore,
		skillNodes
	} from '@praxis/ui';
	import { onDestroy } from 'svelte';

	const progress = getProgressStore();

	let selectedNodeId = $state<string | null>(null);
	let celebrating = $state(false);
	let celebrationTimer: ReturnType<typeof setTimeout> | undefined;

	const selectedNode = $derived(
		selectedNodeId ? (skillNodes.find((node) => node.id === selectedNodeId) ?? null) : null
	);
	const selectedStatus = $derived(
		selectedNode ? progress.statusFor(selectedNode.id) : ('locked' as const)
	);

	function handleNodeClick(nodeId: string) {
		const status = progress.statusFor(nodeId);
		if (status === 'locked') return;

		selectedNodeId = nodeId;
		if (status === 'available') progress.update(nodeId, 'in-progress');
	}

	function completeNode(nodeId: string) {
		progress.complete(nodeId);
		selectedNodeId = null;
		celebrating = true;

		if (celebrationTimer) clearTimeout(celebrationTimer);
		celebrationTimer = setTimeout(() => {
			celebrating = false;
		}, 1800);
	}

	function closePanel() {
		selectedNodeId = null;
	}

	onDestroy(() => {
		if (celebrationTimer) clearTimeout(celebrationTimer);
	});
</script>

<svelte:head>
	<title>Skill Tree — Praxis</title>
	<meta
		name="description"
		content="Explore the Praxis skill tree: five phases of programming skills, dependencies and progress."
	/>
</svelte:head>

<SkillTree onNodeClick={handleNodeClick} selectedNodeId={selectedNodeId ?? undefined} />

{#if selectedNode?.rustLesson}
	<RustLessonModal
		node={selectedNode}
		isCompleted={selectedStatus === 'completed' || selectedStatus === 'mastered'}
		onClose={closePanel}
		onMarkComplete={completeNode}
		onNavigateNode={(nodeId) => (selectedNodeId = nodeId)}
	/>
{:else if selectedNode}
	<Workspace
		node={selectedNode}
		onClose={closePanel}
		onComplete={() => completeNode(selectedNode.id)}
	/>
{/if}

<Celebration active={celebrating} />
