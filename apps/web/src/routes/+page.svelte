<script lang="ts">
	import { Background, Footer, Header, Hero } from '@praxis/ui';
	import type { FooterLink, HeroAction, NavItem } from '@praxis/ui';

	const navItems: NavItem[] = [
		{ label: 'WORKSPACES', href: 'https://github.com/dnbsammie/praxis', external: true },
		{ label: 'DOCS', href: '/docs' },
		{ label: 'LOGIN', href: '/login' }
	];

	const heroActions: HeroAction[] = [
		{ label: 'GET_STARTED/', href: '/dashboard', variant: 'solid' },
		{ label: 'READ_DOCS/', href: '/docs' }
	];

	const footerLinks: FooterLink[] = [
		{ label: 'GitHub', href: 'https://github.com/dnbsammie/praxis', external: true },
		{ label: 'Issues', href: 'https://github.com/dnbsammie/praxis/issues', external: true },
		{
			label: 'Discussions',
			href: 'https://github.com/dnbsammie/praxis/discussions',
			external: true
		},
		{
			label: 'License',
			href: 'https://github.com/dnbsammie/praxis/blob/main/LICENSE',
			external: true
		}
	];
</script>

<svelte:head>
	<title>Praxis — Master Programming Your Way</title>
	<meta
		name="description"
		content="A phase-based learning platform that adapts to your experience. Learn by doing with real projects, live coding environments, and a skill tree that grows with you."
	/>
</svelte:head>

<Background />
<Header items={navItems} />
<main id="main-content">
	<Hero actions={heroActions} />
</main>
<Footer links={footerLinks} />
