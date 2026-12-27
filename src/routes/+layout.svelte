<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import '@fontsource-variable/geist';
	import '@fontsource/dm-serif-display/latin-400.css';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="theme-color" content="#180d18" />
</svelte:head>
{@render children()}
<footer>
	<p>© {new Date().getFullYear()} Toolsmith. Free to use.</p>
	<p>Shared components: <a href="https://github.com/YoyoJesus/SmithUI" target="_blank" rel="noreferrer">SmithUI</a></p>
	<p>Created by <a href="https://asternberg.xyz" target="_blank" rel="noreferrer">Austin Sternberg</a></p>
</footer>
