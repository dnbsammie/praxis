<script lang="ts">
	import { getProgressStore } from './progress.svelte';
	import AppNav from './AppNav.svelte';

	interface Props {
		pathname: string;
	}

	const { pathname }: Props = $props();
	const progress = getProgressStore();
</script>

<aside class="c-app-sidebar" aria-label="Sidebar">
	<AppNav {pathname} />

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
</aside>
