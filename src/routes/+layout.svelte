<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import '@fontsource-variable/inter';
	import '@fontsource/ibm-plex-mono/latin-400.css';
	import '@fontsource/ibm-plex-mono/latin-600.css';
	import Hammer from '@lucide/svelte/icons/hammer';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="theme-color" content="#0d120f" />
</svelte:head>

<div class="site-shell">
	<header class="border-b bg-background text-foreground">
		<div class="mx-auto flex h-16 max-w-7xl items-stretch justify-between border-x px-0">
			<a href="/" class="flex items-center gap-3 px-5 sm:px-7" aria-label="Toolsmith home">
				<span class="grid size-8 place-items-center bg-primary text-primary-foreground"><Hammer class="size-4" strokeWidth={2.4} /></span>
				<span class="text-base font-bold tracking-[-0.035em]">toolsmith<span class="text-primary">/</span></span>
			</a>
			<nav class="flex items-stretch text-sm font-medium" aria-label="Primary navigation">
				<a class="flex items-center border-l px-5 transition-colors hover:bg-primary hover:text-primary-foreground sm:px-7" href="/#tools">Tools</a>
				<a class="flex items-center border-l px-5 transition-colors hover:bg-primary hover:text-primary-foreground sm:px-7" href="/#roadmap">Roadmap</a>
			</nav>
		</div>
	</header>

	{@render children()}

	<footer class="border-border/70 border-t">
		<div class="text-muted-foreground mx-auto flex max-w-7xl flex-col gap-2 px-5 py-7 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
			<p>Built for documents that need to look finished.</p>
			<p class="font-mono text-xs">© {new Date().getFullYear()} Toolsmith</p>
		</div>
	</footer>
</div>
