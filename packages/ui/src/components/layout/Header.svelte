<script lang="ts">
	import type { ClassValue } from 'svelte/elements';
	import type { NavItem } from '../../types';

	interface Props {
		brand?: string;
		homeHref?: string;
		items?: NavItem[];
		navLabel?: string;
		class?: ClassValue;
	}

	const {
		brand = 'PRAXIS',
		homeHref = '/',
		items = [
			{ label: 'WORKSPACES', href: '/workspaces' },
			{ label: 'DOCS', href: '/docs' },
			{ label: 'LOGIN', href: '/login' }
		],
		navLabel = 'Primary',
		class: className
	}: Props = $props();
</script>

<header class={['c-header', className]}>
	<div class="c-header__bar">
		<a class="c-header__brand" href={homeHref} aria-label="{brand} home">{brand}</a>
		<nav class="c-header__nav" aria-label={navLabel}>
			<ul class="c-header__list">
				{#each items as item (item.href)}
					<li>
						<a
							class="c-header__link"
							href={item.href}
							target={item.external ? '_blank' : undefined}
							rel={item.external ? 'noopener noreferrer' : undefined}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</header>
