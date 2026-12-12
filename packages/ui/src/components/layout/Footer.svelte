<script lang="ts">
	import type { ClassValue } from 'svelte/elements';
	import type { FooterLink } from '../../types';
	import { footerParallax } from '../../systems/scroll';

	interface Props {
		id?: string;
		title?: string;
		description?: string;
		linksTitle?: string;
		links?: FooterLink[];
		brand?: string;
		separator?: string;
		tagline?: string;
		homeHref?: string;
		class?: ClassValue;
	}

	const {
		id = 'footer',
		title = 'Ready to Start Learning?',
		description = 'Join thousands of developers mastering their craft with Praxis',
		linksTitle = 'Keep in Touch',
		links = [],
		brand = 'PRAXIS',
		separator = '-',
		tagline = 'SKILLS',
		homeHref = '/',
		class: className
	}: Props = $props();
</script>

<footer {id} class={['c-footer', className]} {@attach footerParallax} aria-label="Site footer">
	<div class="c-footer__panel" data-footer-panel>
		<div class="c-footer__content">
			<div class="c-footer__inner">
				<div class="c-footer__intro">
					<h2 class="c-footer__title">{title}</h2>
					<p class="c-footer__description">{description}</p>
				</div>
				{#if links.length > 0}
					<nav class="c-footer__links" aria-label={linksTitle}>
						<h3 class="c-footer__links-title">{linksTitle}</h3>
						<ul class="c-footer__list">
							{#each links as link (link.href)}
								<li>
									<a
										class="c-footer__link"
										href={link.href}
										target={link.external ? '_blank' : undefined}
										rel={link.external ? 'noopener noreferrer' : undefined}
									>
										{link.label}
									</a>
								</li>
							{/each}
						</ul>
					</nav>
				{/if}
			</div>
			<a class="c-footer__wordmark" href={homeHref} aria-label="{brand} {tagline} home">
				<span>{brand}</span>
				<span class="c-footer__separator" aria-hidden="true">{separator}</span>
				<span>{tagline}</span>
			</a>
		</div>
	</div>
</footer>
