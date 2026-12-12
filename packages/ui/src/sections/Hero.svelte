<script lang="ts">
	import type { ClassValue } from 'svelte/elements';
	import type { HeroAction } from '../../types';
	import Button from '../components/ui/Button.svelte';

	interface Props {
		id?: string;
		eyebrow?: string;
		title?: string;
		titleAccent?: string;
		description?: string;
		actions?: HeroAction[];
		wordmark?: string;
		class?: ClassValue;
	}

	const {
		id = 'hero',
		eyebrow,
		title = 'Master Programming',
		titleAccent = 'Your Way',
		description = 'A phase-based learning platform that adapts to your experience. Learn by doing with real projects, live coding environments, and a skill tree that grows with you.',
		actions = [
			{ label: 'GET_STARTED/', href: 'https://github.com/dnbsammie/praxis', external: true },
			{ label: 'READ_DOCS/', href: 'https://github.com/dnbsammie/praxis#readme', external: true }
		],
		wordmark = 'PRAXIS',
		class: className
	}: Props = $props();

	const titleId = $derived(`${id}-title`);
	const letters = $derived(
		Array.from(wordmark).map((letter, index) => ({ id: `${letter}-${index}`, letter }))
	);
</script>

<section {id} class={['o-section', 'c-hero', className]} aria-labelledby={titleId}>
	<div class="o-container c-hero__inner">
		<div class="o-panel c-hero__content">
			{#if eyebrow}
				<p class="c-hero__eyebrow">{eyebrow}</p>
			{/if}

			<h1 id={titleId} class="c-hero__title">
				{title}
				{#if titleAccent}
					<span class="c-hero__title-accent">{titleAccent}</span>
				{/if}
			</h1>

			{#if description}
				<p class="c-hero__description">{description}</p>
			{/if}

			{#if actions.length > 0}
				<div class="c-hero__actions">
					{#each actions as action (action.label)}
						<Button
							href={action.href}
							external={action.external}
							variant={action.variant ?? 'outline'}
						>
							{action.label}
						</Button>
					{/each}
				</div>
			{/if}
		</div>

		<div class="o-panel c-hero__mark" aria-hidden="true">
			{#each letters as { id, letter } (id)}
				<span class="c-hero__letter">{letter}</span>
			{/each}
		</div>
	</div>
</section>
