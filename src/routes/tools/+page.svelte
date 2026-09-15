<script lang="ts">
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import ToolCard from '$lib/components/tool-card.svelte';
	import { tools } from '$lib/tools';
</script>

<svelte:head><title>Tools: Toolsmith</title><meta name="description" content="Browse the Toolsmith document tools." /></svelte:head>

<main class="mx-auto min-h-[calc(100dvh-10rem)] max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
	<a href="/" class="inline-flex items-center gap-2 rounded-full text-sm text-muted-foreground transition-colors hover:text-foreground">
		<ArrowLeft class="size-4" /> Home
	</a>
	<header class="mt-10 flex flex-col gap-5 border-b pb-10 lg:flex-row lg:items-end lg:justify-between">
		<h1 class="text-5xl font-semibold tracking-[-0.055em] sm:text-6xl">Tools</h1>
		<p class="max-w-md text-lg leading-relaxed text-muted-foreground">Each tool has one job. Add your content, adjust a few options, and export.</p>
	</header>

	<section class="grid gap-4 py-10 md:grid-cols-3">
		{#each tools as tool}
			<ToolCard {...tool} />
		{/each}
	</section>
</main>
