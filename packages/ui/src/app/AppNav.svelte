<script lang="ts">
	import { appNavItems, isActivePath } from './navigation';

	interface Props {
		pathname: string;
		onNavigate?: () => void;
	}

	const { pathname, onNavigate }: Props = $props();
</script>

<nav class="c-app-nav" aria-label="Application">
	{#each appNavItems as item (item.href)}
		{@const Icon = item.icon}
		<a
			class="c-app-nav__link"
			class:is-active={isActivePath(pathname, item.href)}
			href={item.href}
			aria-current={isActivePath(pathname, item.href) ? 'page' : undefined}
			onclick={() => onNavigate?.()}
		>
			<Icon size={18} aria-hidden="true" />
			<span>{item.label}</span>
		</a>
	{/each}
</nav>
