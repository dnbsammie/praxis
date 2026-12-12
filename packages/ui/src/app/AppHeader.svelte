<script lang="ts">
	import { Keyboard, Menu, Settings, User } from '@lucide/svelte';
	import { isActivePath } from './navigation';
	import ThemeToggle from './ThemeToggle.svelte';

	interface Props {
		pathname: string;
		onMenu: () => void;
		onShortcuts: () => void;
	}

	const { pathname, onMenu, onShortcuts }: Props = $props();
</script>

<header class="c-app-header">
	<div class="c-app-header__group">
		<button
			type="button"
			class="c-icon-button"
			onclick={onMenu}
			aria-label="Toggle navigation"
			title="Toggle navigation"
		>
			<Menu size={19} aria-hidden="true" />
		</button>

		<a class="c-app-brand" href="/" aria-label="Praxis home">
			<span class="c-app-brand__mark" aria-hidden="true"></span>
			<span class="c-app-brand__name">PRAXIS</span>
		</a>

		<span class="c-app-header__section" aria-hidden="true">/ LEARNING OS</span>
	</div>

	<div class="c-app-header__actions">
		<ThemeToggle />

		<button
			type="button"
			class="c-icon-button"
			onclick={onShortcuts}
			aria-label="Keyboard shortcuts"
			title="Keyboard shortcuts (?)"
		>
			<Keyboard size={18} aria-hidden="true" />
		</button>

		<a
			class="c-icon-button"
			class:is-active={isActivePath(pathname, '/settings')}
			href="/settings"
			aria-label="Settings"
			title="Settings"
		>
			<Settings size={18} aria-hidden="true" />
		</a>

		<a
			class="c-icon-button"
			class:is-active={isActivePath(pathname, '/profile')}
			href="/profile"
			aria-label="Profile"
			title="Profile"
		>
			<User size={18} aria-hidden="true" />
		</a>
	</div>
</header>
