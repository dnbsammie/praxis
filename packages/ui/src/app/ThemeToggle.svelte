<script lang="ts">
	import { Moon, Sun } from '@lucide/svelte';
	import { theme, toggleThemeMode } from './theme.svelte';

	const label = $derived(theme.mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
</script>

<button
	type="button"
	class="c-icon-button"
	onclick={toggleThemeMode}
	title={label}
	aria-label={label}
>
	{#if theme.mode === 'dark'}
		<Sun size={18} aria-hidden="true" />
	{:else}
		<Moon size={18} aria-hidden="true" />
	{/if}
</button>
