<script lang="ts">
	import { onMount } from 'svelte';
	import { X } from '@lucide/svelte';

	interface Props {
		onClose: () => void;
	}

	const { onClose }: Props = $props();
	let closeButton = $state<HTMLButtonElement>();

	const shortcuts = [
		{ keys: ['Ctrl / ⌘', 'H'], action: 'Open home' },
		{ keys: ['Ctrl / ⌘', 'D'], action: 'Open dashboard' },
		{ keys: ['Ctrl / ⌘', 'S'], action: 'Open skill tree' },
		{ keys: ['Ctrl / ⌘', 'P'], action: 'Open profile' },
		{ keys: ['?'], action: 'Toggle shortcuts' },
		{ keys: ['Esc'], action: 'Close dialog' }
	];

	onMount(() => closeButton?.focus());
</script>

<div class="c-dialog">
	<button class="c-dialog__scrim" type="button" aria-label="Close shortcuts" onclick={onClose}
	></button>

	<div
		class="c-dialog__panel c-dialog__panel--sm"
		role="dialog"
		aria-modal="true"
		aria-labelledby="shortcuts-title"
	>
		<header class="c-dialog__header">
			<h2 id="shortcuts-title">Keyboard shortcuts</h2>
			<button
				bind:this={closeButton}
				type="button"
				class="c-icon-button"
				onclick={onClose}
				aria-label="Close keyboard shortcuts"
			>
				<X size={18} aria-hidden="true" />
			</button>
		</header>

		<div class="c-shortcuts">
			{#each shortcuts as shortcut (shortcut.action)}
				<div class="c-shortcuts__row">
					<span>{shortcut.action}</span>
					<span class="c-shortcuts__keys">
						{#each shortcut.keys as key (key)}
							<kbd>{key}</kbd>
						{/each}
					</span>
				</div>
			{/each}
		</div>
	</div>
</div>
