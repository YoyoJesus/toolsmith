<script lang="ts">
	import Github from '$lib/components/github-icon.svelte';
	import DocStack from '$lib/components/doc-stack.svelte';
	import ToolCard from '$lib/components/tool-card.svelte';
	import { tools } from '$lib/tools';

	const roadmap = [
		{ phase: 'Now', status: 'bg-primary', items: 'Better exports, accessibility, and navigation across the three live tools.' },
		{ phase: 'Next', status: 'bg-primary/50', items: 'Cover letters, reference sheets, invoices, and formal letters.' },
		{ phase: 'Later', status: 'bg-muted-foreground/40', items: 'Certificates, event badges, lab reports, notes, posters, and agendas.' }
	];
</script>

<svelte:head>
	<title>Toolsmith: document tools</title>
	<meta name="description" content="Small, focused tools for making resumes, email signatures, and business cards." />
</svelte:head>

<main>
	<section class="relative overflow-hidden">
		<div class="hero-grid pointer-events-none absolute inset-0"></div>
		<div class="hero-glow pointer-events-none absolute top-40 left-1/2 h-[28rem] w-[46rem] -translate-x-1/2"></div>

		<div class="relative mx-auto max-w-6xl px-5 pt-20 text-center sm:px-8 sm:pt-28">
			<h1 class="hero-title mx-auto max-w-5xl">
				Make the document.<br /><span class="text-muted-foreground">Skip the formatting.</span>
			</h1>
			<p class="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
				Free, open source tools for resumes, email signatures, and business cards. Fill in your details and download a finished file.
			</p>
			<div class="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
				<a href="#tools" class="rounded-full bg-foreground px-6 py-3 text-[0.95rem] font-medium text-background transition-colors hover:bg-primary">
					Pick a tool
				</a>
				<a
					href="https://github.com/YoyoJesus/toolsmith"
					target="_blank"
					rel="noreferrer"
					class="flex items-center gap-2 rounded-full px-5 py-3 text-[0.95rem] text-muted-foreground transition-colors hover:text-foreground"
				>
					<Github class="size-4" /> View the source
				</a>
			</div>
		</div>

		<div class="relative mt-16 px-5 sm:mt-20 sm:px-8">
			<DocStack />
		</div>
	</section>

	<section id="tools" class="mx-auto max-w-6xl scroll-mt-20 px-5 pt-10 pb-20 sm:px-8 sm:pb-28">
		<div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
			<h2 class="max-w-md text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">One job per tool, done properly.</h2>
			<p class="max-w-sm text-muted-foreground">Add your content, adjust a few options, and export.</p>
		</div>
		<div class="mt-10 grid gap-4 md:grid-cols-3">
			{#each tools as tool}
				<ToolCard {...tool} />
			{/each}
		</div>
	</section>

	<section id="roadmap" class="mx-auto max-w-6xl scroll-mt-20 px-5 pb-24 sm:px-8 sm:pb-32">
		<div class="rounded-3xl border bg-card/50 p-6 sm:p-10">
			<h2 class="text-2xl font-semibold tracking-[-0.035em]">What's coming</h2>
			<div class="mt-8 grid gap-8 sm:grid-cols-3 sm:gap-10">
				{#each roadmap as item}
					<div>
						<p class="flex items-center gap-2 text-sm font-medium">
							<span class={`size-2 rounded-full ${item.status}`}></span>{item.phase}
						</p>
						<p class="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{item.items}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>
</main>
