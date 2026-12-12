export type ButtonVariant = 'outline' | 'solid' | 'ghost';

export type ButtonSize = 'sm' | 'md' | 'lg';

export interface NavItem {
	label: string;
	href: string;
	external?: boolean;
}

export interface HeroAction extends NavItem {
	variant?: ButtonVariant;
}

export type FooterLink = NavItem;
