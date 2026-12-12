import { config } from '@praxis/eslint-config';

export default [
	...config,
	{
		files: ['**/*.svelte'],
		rules: {
			// The package is consumed by SvelteKit apps but does not know their routes.
			'svelte/no-navigation-without-resolve': 'off'
		}
	}
];
