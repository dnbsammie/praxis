<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { ButtonSize, ButtonVariant } from '../../types';

	interface Props extends Omit<HTMLAttributes<HTMLElement>, 'class'> {
		children: Snippet;
		class?: ClassValue;
		href?: string;
		variant?: ButtonVariant;
		size?: ButtonSize;
		external?: boolean;
		type?: 'button' | 'submit' | 'reset';
		disabled?: boolean;
	}

	const {
		children,
		class: className,
		href,
		variant = 'outline',
		size = 'md',
		external = false,
		type = 'button',
		disabled = false,
		...rest
	}: Props = $props();

	const classes = $derived(['c-button', `c-button--${variant}`, `c-button--${size}`, className]);
</script>

{#if href}
	<a
		{href}
		class={classes}
		target={external ? '_blank' : undefined}
		rel={external ? 'noopener noreferrer' : undefined}
		{...rest}
	>
		{@render children()}
	</a>
{:else}
	<button class={classes} {type} {disabled} {...rest}>
		{@render children()}
	</button>
{/if}
