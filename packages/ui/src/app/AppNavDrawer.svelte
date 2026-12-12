<script lang="ts">
	import { onMount } from 'svelte';
	import { X } from '@lucide/svelte';
	import { getProgressStore } from './progress.svelte';
	import AppNav from './AppNav.svelte';

	interface Props {
		pathname: string;
		onClose: () => void;
	}

	const { pathname, onClose }: Props = $props();
	const progress = getProgressStore();
	let closeButton = $state<HTMLButtonElement>();

	onMount(() => closeButton?.focus());

	function onNavigate() {
		onClose();
	}
</script>

<div class="c-app-drawer">
	<button class="c-app-drawer__scrim" type="button" aria-label="Close navigation" onclick={onClose}
	></button>

	<div class="c-app-drawer__panel" role="dialog" aria-modal="true" aria-label="Navigation">
		<div class="c-app-drawer__header">
			<a class="c-app-brand" href="/" onclick={onClose}>
				<span class="c-app-brand__mark" aria-hidden="true"></span>
				<span class="c-app-brand__name">PRAXIS</span>
			</a>
			<button
				bind:this={closeButton}
				type="button"
				class="c-icon-button"
				onclick={onClose}
				aria-label="Close navigation"
			>
				<X size={18} aria-hidden="true" />
			</button>
		</div>

		<AppNav {pathname} {onNavigate} />

		<div class="c-app-sidebar__stats">
			<p class="c-app-sidebar__stats-label">Quick stats</p>
			<p class="c-app-sidebar__stats-value">
				{progress.completedCount} / {progress.total} completed
			</p>
			<div
				class="c-progress"
				role="progressbar"
				aria-label="Curriculum completed"
				aria-valuenow={progress.percent}
				aria-valuemin={0}
				aria-valuemax={100}
			>
				<span class="c-progress__bar" style={`width: ${progress.percent}%`}></span>
			</div>
		</div>

		<a class="c-app-drawer__settings" href="/settings" onclick={onClose}>Settings</a>
	</div>
</div>
