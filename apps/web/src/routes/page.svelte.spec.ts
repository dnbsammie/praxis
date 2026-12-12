import { describe, expect, it } from 'vitest';
import Page from './+page.svelte';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';

describe('+page.svelte', () => {
	it('renders the landing hero', async () => {
		await render(Page);

		await expect
			.element(page.getByRole('heading', { level: 1, name: /Master Programming/ }))
			.toBeInTheDocument();
	});

	it('renders the primary navigation and calls to action', async () => {
		await render(Page);

		await expect.element(page.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();
		await expect.element(page.getByRole('link', { name: /GET_STARTED/ })).toBeInTheDocument();
		await expect.element(page.getByRole('link', { name: /READ_DOCS/ })).toBeInTheDocument();
	});

	it('renders the footer call to action', async () => {
		await render(Page);

		await expect
			.element(page.getByRole('heading', { level: 2, name: /Ready to Start Learning/ }))
			.toBeInTheDocument();
		await expect.element(page.getByRole('link', { name: 'GitHub' })).toBeInTheDocument();
	});
});
