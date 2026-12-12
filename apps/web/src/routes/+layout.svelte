<script lang="ts">
	import '@praxis/ui/styles.css';
	import { favicon } from '@praxis/ui';

	const { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
