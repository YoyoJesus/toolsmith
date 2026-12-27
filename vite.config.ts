import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// defaults to rune mode for the project, except for `node_modules`. Can be removed in svelte 6.
				runes: ({ filename }) => (filename.split(/[\\/]/).includes('node_modules') ? undefined : true)
			},
			adapter: adapter({
				runtime: 'nodejs22.x'
			})
		})
	]
});
