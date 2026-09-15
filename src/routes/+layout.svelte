<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import '@fontsource-variable/geist';
	import '@fontsource-variable/geist-mono';
	import Github from '$lib/components/github-icon.svelte';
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
				<a class="rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground" href="/#roadmap">Roadmap</a>
				<a
					class="ml-2 hidden items-center gap-2 rounded-full border bg-card px-3.5 py-1.5 font-medium transition-colors hover:border-input hover:bg-secondary sm:flex"
					href="https://github.com/YoyoJesus/toolsmith"
					target="_blank"
					rel="noreferrer"
				>
					<Github class="size-4" /> GitHub
				</a>
			</nav>
		</div>
	</header>

	{@render children()}

	<footer class="border-t">
		<div class="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
			<p>© {new Date().getFullYear()} Toolsmith. Open source and free to use.</p>
			<div class="flex gap-5">
				<a class="transition-colors hover:text-foreground" href="/tools">All tools</a>
				<a class="transition-colors hover:text-foreground" href="https://github.com/YoyoJesus/toolsmith" target="_blank" rel="noreferrer">Source</a>
			</div>
		</div>
	</footer>
</div>
