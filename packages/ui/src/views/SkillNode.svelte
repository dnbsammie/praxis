<script lang="ts">
	import { CheckCircle2, Lock, PlayCircle, Star } from '@lucide/svelte';
	import type { NodeStatus, SkillNode as SkillNodeType } from '../data/skillTreeData';

	interface Props {
		node: SkillNodeType;
		status: NodeStatus;
		progress: number;
		highlighted?: boolean;
		onclick?: () => void;
	}

	const { node, status, progress, highlighted = false, onclick }: Props = $props();

	const statusIcons = {
		locked: Lock,
		available: PlayCircle,
		'in-progress': PlayCircle,
		completed: CheckCircle2,
		mastered: Star
	};

	const Icon = $derived(statusIcons[status]);
	const interactive = $derived(
		status === 'available' ||
			status === 'in-progress' ||
			status === 'completed' ||
			status === 'mastered'
	);
</script>

<button
	type="button"
	class="c-skill-node"
	class:is-locked={status === 'locked'}
	class:is-available={status === 'available'}
	class:is-in-progress={status === 'in-progress'}
	class:is-completed={status === 'completed'}
	class:is-mastered={status === 'mastered'}
	class:is-highlighted={highlighted}
	style={`left: ${node.position.x}px; top: ${node.position.y}px; --node-color: var(--node-${node.type});`}
	aria-label={`${node.title} — ${status.replace('-', ' ')}`}
	aria-disabled={!interactive}
	{onclick}
	title={`${node.title} · ${node.type} · ${node.estimatedTime}`}
>
	<span class="c-skill-node__icon">
		<Icon size={22} aria-hidden="true" />
	</span>
	<span class="c-skill-node__title">{node.title}</span>
	<span class="c-skill-node__time">{node.estimatedTime}</span>

	{#if status === 'in-progress' && progress > 0}
		<span class="c-skill-node__progress" aria-hidden="true">
			<span style={`width: ${progress}%`}></span>
		</span>
	{/if}
</button>
