import {
	BookOpen,
	Home,
	LayoutDashboard,
	Map as MapIcon,
	User,
	type LucideIcon
} from '@lucide/svelte';

export interface AppNavItem {
	label: string;
	href: string;
	icon: LucideIcon;
}

export const appNavItems: AppNavItem[] = [
	{ label: 'Home', href: '/', icon: Home },
	{ label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
	{ label: 'Skill Tree', href: '/skill-tree', icon: MapIcon },
	{ label: 'Profile', href: '/profile', icon: User },
	{ label: 'Documentation', href: '/docs', icon: BookOpen }
];

export const bottomNavItems: AppNavItem[] = [
	{ label: 'Home', href: '/', icon: Home },
	{ label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
	{ label: 'Skills', href: '/skill-tree', icon: MapIcon },
	{ label: 'Profile', href: '/profile', icon: User },
	{ label: 'Docs', href: '/docs', icon: BookOpen }
];

export function isActivePath(pathname: string, href: string): boolean {
	if (href === '/') return pathname === '/';
	return pathname === href || pathname.startsWith(`${href}/`);
}
