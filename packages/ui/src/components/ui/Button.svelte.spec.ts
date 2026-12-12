import { describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import ButtonFixture from './ButtonFixture.svelte';

describe('Button', () => {
	it('renders a link when href is provided', async () => {
		await render(ButtonFixture, { href: '/docs' });

		const link = page.getByRole('link', { name: 'Docs' });

		await expect.element(link).toBeInTheDocument();
		await expect.element(link).toHaveAttribute('href', '/docs');
	});
});
