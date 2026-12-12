<script lang="ts">
	import { AppShell, createProgressStore, setProgressStore } from '@praxis/ui';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';

	const { children } = $props();

	const progress = createProgressStore();
	progress.load();
	setProgressStore(progress);

	const pathname = $derived(page.url.pathname);
</script>

<AppShell {pathname} navigate={goto}>
	{@render children()}
</AppShell>
