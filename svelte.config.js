import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),

	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: undefined,
			precompress: false,
			strict: true
		}),
		prerender: {
			handleHttpError: 'warn',
			entries: [
				'/',
				'/togu',
				'/togu/image-resizer',
				'/togu/media-watermarker',
				'/togu/canvas',
				'/togu/face-edit',
				'/sorina',
				'/privacy',
				'/privacy/sorina',
				'/terms',
				'/contact'
			]
		}
	}
};

export default config;
