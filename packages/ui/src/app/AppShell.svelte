<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import { getProgressStore } from './progress.svelte';
	import { initTheme } from './theme.svelte';
	import AppHeader from './AppHeader.svelte';
	import AppSidebar from './AppSidebar.svelte';
	import AppNavDrawer from './AppNavDrawer.svelte';
	import AppBottomNav from './AppBottomNav.svelte';
	import ShortcutsDialog from './ShortcutsDialog.svelte';
	import Onboarding from './Onboarding.svelte';

	interface Props {
		pathname: string;
		navigate?: (href: string) => void;
		children: Snippet;
	}

	const { pathname, navigate, children }: Props = $props();
	const progress = getProgressStore();

	let sidebarOpen = $state(true);
	let drawerOpen = $state(false);
	let shortcutsOpen = $state(false);

	onMount(initTheme);

	const go = (href: string) => {
		if (navigate) {
			navigate(href);
		} else if (typeof window !== 'undefined') {
			window.location.href = href;
		}
	};

	const handleMenu = () => {
		if (typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches) {
			sidebarOpen = !sidebarOpen;
		} else {
			drawerOpen = !drawerOpen;
		}
	};

	const handleShortcuts = () => {
		shortcutsOpen = true;
	};

	const isEditableTarget = (target: EventTarget | null) => {
		if (!(target instanceof HTMLElement)) return false;
		return (
			target.isContentEditable ||
			target instanceof HTMLInputElement ||
			target instanceof HTMLTextAreaElement ||
			target instanceof HTMLSelectElement
		);
	};

	const handleKeydown = (event: KeyboardEvent) => {
		if (event.key === '?' && !isEditableTarget(event.target)) {
			event.preventDefault();
			shortcutsOpen = !shortcutsOpen;
			return;
		}

		if (event.key === 'Escape') {
			shortcutsOpen = false;
			drawerOpen = false;
			return;
		}

		if (!(event.metaKey || event.ctrlKey) || event.altKey) return;

		const routes: Record<string, string> = {
			h: '/',
			d: '/dashboard',
			s: '/skill-tree',
			p: '/profile'
		};
		const href = routes[event.key.toLowerCase()];
		if (!href) return;

		event.preventDefault();
		go(href);
	};

	const finishOnboarding = () => {
		if (pathname !== '/dashboard') go('/dashboard');
	};
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="c-app">
	<a class="c-app__skip" href="#main-content">Skip to content</a>

	<AppHeader {pathname} onMenu={handleMenu} onShortcuts={handleShortcuts} />

	<div class="c-app__body">
		{#if sidebarOpen}
			<AppSidebar {pathname} />
		{/if}

		<main id="main-content" class="c-app__main" tabindex="-1">
			{@render children()}
		</main>
	</div>

	{#if drawerOpen}
		<AppNavDrawer {pathname} onClose={() => (drawerOpen = false)} />
	{/if}

	<AppBottomNav {pathname} />

	{#if shortcutsOpen}
		<ShortcutsDialog onClose={() => (shortcutsOpen = false)} />
	{/if}

	{#if !progress.onboarded}
		<Onboarding onComplete={finishOnboarding} />
	{/if}
</div>
