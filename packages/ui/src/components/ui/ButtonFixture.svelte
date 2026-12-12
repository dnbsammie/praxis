<script lang="ts">
	import Button from './Button.svelte';

	const { href = '/docs' } = $props();
</script>

<Button {href}>Docs</Button>
