<script lang="ts">
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import { Button } from '$lib/components/ui/button/index.js';

	const groups = [
		{ phase: 'Now', title: 'Improve the three core tools', description: 'Tighten the existing workflows before adding more.', items: ['Shared navigation and identity', 'Accessibility and performance', 'More reliable exports'] },
		{ phase: 'Next', title: 'Add everyday work documents', description: 'Cover the documents people rebuild most often.', items: ['Cover letters', 'Reference sheets', 'Invoices and formal letters'] },
		{ phase: 'Later', title: 'Expand into specialist formats', description: 'Apply the same approach to events, school, and technical work.', items: ['Certificates and event badges', 'Lab reports and lecture notes', 'Posters, agendas, and CTF writeups'] }
	];
</script>

<svelte:head><title>Roadmap — Toolsmith</title><meta name="description" content="What is planned next for Toolsmith." /></svelte:head>

<main class="mx-auto min-h-[calc(100dvh-8rem)] max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
	<Button variant="ghost" href="/" class="-ml-2 mb-12"><ArrowLeft data-icon="inline-start" /> Home</Button>
	<header class="max-w-3xl pb-14">
		<p class="section-label">Roadmap</p>
		<h1 class="mt-4 text-5xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-7xl">What we’re working on.</h1>
		<p class="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">Toolsmith grows one useful document at a time. Plans may move as the existing tools improve.</p>
	</header>

	<section class="border-y">
		{#each groups as group, index}
			<article class="grid gap-6 border-b py-10 last:border-b-0 sm:grid-cols-[5rem_0.8fr_1.2fr] sm:gap-10">
				<div class="font-mono text-xs text-muted-foreground">0{index + 1}</div>
				<div><Badge variant={index === 0 ? 'default' : 'outline'}>{group.phase}</Badge><h2 class="mt-4 text-2xl font-semibold tracking-[-0.035em]">{group.title}</h2><p class="mt-3 text-sm leading-relaxed text-muted-foreground">{group.description}</p></div>
				<ul class="space-y-3 sm:pt-9">
					{#each group.items as item}<li class="border-b pb-3 text-sm last:border-b-0">{item}</li>{/each}
				</ul>
			</article>
		{/each}
	</section>
</main>
