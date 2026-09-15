<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import '@fontsource-variable/geist';
	import '@fontsource-variable/geist-mono';
	import '@fontsource-variable/outfit';
	import Hammer from '@lucide/svelte/icons/hammer';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="theme-color" content="#0e1310" />
</svelte:head>

<div class="min-h-dvh">
	<header class="sticky top-0 z-50 border-b border-transparent bg-background/70 backdrop-blur-lg">
		<div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
			<a href="/" class="flex items-center gap-2.5 rounded-md" aria-label="Toolsmith home">
				<span class="grid size-7 place-items-center rounded-lg bg-primary text-primary-foreground"><Hammer class="size-4" strokeWidth={2.4} /></span>
				<span class="text-[0.95rem] font-semibold tracking-[-0.02em]">Toolsmith</span>
			</a>
			<nav class="flex items-center gap-1 text-sm" aria-label="Primary navigation">
				<a class="rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground" href="/#tools">Tools</a>
				<a class="rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground" href="/#roadmap">Roadmap</a>			</nav>
		</div>
	</header>

	{@render children()}

	<footer class="border-t">
		<div class="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
			<p>© {new Date().getFullYear()} Toolsmith. Free to use.</p>
			<p>
				Created by
				<a class="text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline" href="https://asternberg.xyz" target="_blank" rel="noreferrer">Austin Sternberg</a>
			</p>
		</div>
	</footer>
</div>
