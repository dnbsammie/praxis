<script lang="ts">
	import { Clock, Link as LinkIcon, Tag, X } from '@lucide/svelte';
	import { skillNodes, type NodeStatus, type SkillNode } from '../data/skillTreeData';

	interface Props {
		node: SkillNode;
		status: NodeStatus;
		onClose: () => void;
	}

	const { node, status, onClose }: Props = $props();

	const dependencyNames = $derived(
		node.dependencies.map((id) => skillNodes.find((candidate) => candidate.id === id)?.title ?? id)
	);
</script>

<aside class="c-node-panel" aria-label="Node details">
	<header class="c-node-panel__header">
		<div>
			<p class="c-eyebrow">Node details</p>
			<h2>{node.title}</h2>
		</div>
		<button type="button" class="c-icon-button" onclick={onClose} aria-label="Close node details">
			<X size={16} aria-hidden="true" />
		</button>
	</header>

	<div class="c-node-panel__body">
		<p class="c-node-panel__description">{node.description}</p>

		<dl class="c-node-panel__facts">
			<div>
				<dt><Clock size={15} aria-hidden="true" /> Estimated time</dt>
				<dd>{node.estimatedTime}</dd>
			</div>
			<div>
				<dt><Tag size={15} aria-hidden="true" /> Type</dt>
				<dd><span class="c-tag c-tag--{node.type}">{node.type}</span></dd>
			</div>
			<div>
				<dt>Status</dt>
				<dd><span class="c-status c-status--{status}">{status.replace('-', ' ')}</span></dd>
			</div>
			{#if dependencyNames.length > 0}
				<div>
					<dt><LinkIcon size={15} aria-hidden="true" /> Dependencies</dt>
					<dd class="c-node-panel__dependencies">
						{#each dependencyNames as dependency (dependency)}
							<span>{dependency}</span>
						{/each}
					</dd>
				</div>
			{/if}
		</dl>

		{#if node.challenge}
			<section class="c-node-panel__preview">
				<p class="c-eyebrow">Challenge preview</p>
				<h3>{node.challenge.title}</h3>
				<p>{node.challenge.instructions}</p>
			</section>
		{:else if node.rustLesson}
			<section class="c-node-panel__preview">
				<p class="c-eyebrow">Rust lesson</p>
				<h3>Guided theory × exercise × solution</h3>
				<p>{node.rustLesson.theory.overview}</p>
			</section>
		{/if}

		<p class="c-node-panel__hint">
			{#if status === 'locked'}
				Complete the prerequisites to unlock this node.
			{:else}
				Select the node to open its workspace and continue.
			{/if}
		</p>
	</div>
</aside>
