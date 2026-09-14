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
	<meta name="theme-color" content="#0f1714" />
</svelte:head>

<div class="site-shell">
	<header class="border-border border-b bg-background">
		<div class="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8">
			<a href="/" class="flex items-center gap-2.5" aria-label="Toolsmith home">
				<Hammer class="text-primary size-4" strokeWidth={2.2} />
				<span class="font-mono text-sm font-semibold uppercase tracking-[0.08em]">Toolsmith</span>
			</a>
			<nav class="flex items-center gap-6 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground" aria-label="Primary navigation">
				<a class="transition-colors hover:text-primary" href="/#tools">Tools</a>
				<a class="transition-colors hover:text-primary" href="/#roadmap">Roadmap</a>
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
