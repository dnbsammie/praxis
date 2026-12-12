<script lang="ts">
	import { Settings } from '@praxis/ui';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	const handleReset = () => {
		goto(resolve('/dashboard'));
	};
</script>

<svelte:head>
	<title>Settings — Praxis</title>
	<meta
		name="description"
		content="Manage your Praxis interface theme, progress backups and local learning data."
	/>
</svelte:head>

<Settings onReset={handleReset} />
