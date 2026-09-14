<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import '@fontsource-variable/inter';
	import '@fontsource/ibm-plex-mono/latin-400.css';
	import '@fontsource/ibm-plex-mono/latin-600.css';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import Code2 from '@lucide/svelte/icons/code-2';
	import Hammer from '@lucide/svelte/icons/hammer';
	import { Button } from '$lib/components/ui/button/index.js';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="theme-color" content="#f3f0e8" />
</svelte:head>

<div class="site-shell">
	<header class="border-border/70 bg-background/80 sticky top-0 z-50 border-b backdrop-blur-xl">
		<div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
			<a href="/" class="group flex items-center gap-3" aria-label="Toolsmith home">
				<span class="bg-primary text-primary-foreground grid size-9 place-items-center rounded-lg transition-transform group-hover:-rotate-6">
					<Hammer class="size-4" strokeWidth={2.4} />
				</span>
				<span class="text-base font-bold tracking-[-0.03em]">toolsmith<span class="text-primary">/</span></span>
			</a>
			<nav class="flex items-center gap-1" aria-label="Primary navigation">
				<Button variant="ghost" size="sm" href="/#tools">Tools</Button>
				<Button variant="ghost" size="sm" href="/roadmap">Roadmap</Button>
				<Button variant="outline" size="sm" href="https://github.com/YoyoJesus/toolsmith" target="_blank" rel="noreferrer" class="ml-1 hidden sm:inline-flex">
					<Code2 data-icon="inline-start" /> Source <ArrowUpRight data-icon="inline-end" />
				</Button>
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
