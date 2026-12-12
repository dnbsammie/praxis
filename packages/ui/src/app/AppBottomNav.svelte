<script lang="ts">
	import { bottomNavItems, isActivePath } from './navigation';

	interface Props {
		pathname: string;
	}

	const { pathname }: Props = $props();
</script>

<nav class="c-app-bottom-nav" aria-label="Primary">
	{#each bottomNavItems as item (item.href)}
		{@const Icon = item.icon}
		{@const active = isActivePath(pathname, item.href)}
		<a
			class="c-app-bottom-nav__link"
			class:is-active={active}
			href={item.href}
			aria-current={active ? 'page' : undefined}
		>
			<Icon size={20} aria-hidden="true" />
			<span>{item.label}</span>
		</a>
	{/each}
</nav>
