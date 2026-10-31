<script lang="ts">
	import DocStack from '$lib/components/doc-stack.svelte';
	import ToolCard from '$lib/components/tool-card.svelte';
	import { tools } from '$lib/tools';

	const roadmap = [
		{ phase: 'Coming next', status: 'bg-primary', items: ['Project reports', 'Event certificates', 'Event badges'] },
		{ phase: 'Further ahead', status: 'bg-muted-foreground/40', items: ['Cover letters', 'Reference sheets', 'Invoices', 'Formal letters', 'Lab reports', 'Notes', 'Posters', 'Agendas'] }
	];
</script>

<svelte:head>
	<title>Toolsmith: document tools</title>
	<meta name="description" content="Free tools for resumes, email signatures, and business cards. Project reports, event certificates, and event badges are coming next." />
</svelte:head>

<main>
	<section class="relative overflow-hidden">
		<div class="orb top-10 -left-24 size-80"></div>
		<div class="orb top-72 left-40 size-56 opacity-70"></div>
		<div class="orb top-24 -right-20 size-96"></div>

		<div class="relative mx-auto grid max-w-6xl gap-10 px-5 pt-20 sm:px-8 sm:pt-28 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
			<h1 class="hero-title">
				Make the document.<br /><span class="text-muted-foreground">Skip the formatting.</span>
			</h1>
			<div class="lg:pb-3">
				<p class="mb-3 text-sm font-medium text-primary">For your career, projects, and events.</p>
				<p class="max-w-md text-lg leading-relaxed text-muted-foreground">
					Free tools for resumes, email signatures, and business cards. Fill in your details and download a finished file.
				</p>
				<div class="mt-7 flex flex-wrap items-center gap-3">
					<a href="#tools" class="rounded-full bg-primary px-6 py-3 text-[0.95rem] font-medium text-primary-foreground transition-colors hover:bg-foreground">
						Pick a tool
					</a>
					<a
						href="#roadmap"
						class="rounded-full border border-input px-5 py-3 text-[0.95rem] transition-colors hover:border-foreground/40 hover:bg-secondary"
					>
						See what's coming
					</a>
				</div>
			</div>
		</div>

		<div class="relative mt-16 px-5 sm:mt-20 sm:px-8">
			<DocStack />
		</div>
	</section>

	<section aria-label="Overview video" class="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-20">
		<video
			class="aspect-video w-full rounded-2xl border bg-card"
			controls
			playsinline
			preload="none"
			poster="/video/toolsmith-overview.jpg"
			aria-label="Toolsmith overview: a walkthrough of ResumeSmith, EmailSmith, and CardSmith"
		>
			<source src="/video/toolsmith-overview.mp4" type="video/mp4" />
			<track kind="captions" src="/video/toolsmith-overview.vtt" srclang="en" label="English" />
		</video>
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
		<h2 class="text-2xl font-semibold tracking-[-0.035em]">What's coming</h2>
		<p class="mt-3 max-w-xl leading-relaxed text-muted-foreground">Project reports, event certificates, and event badges are up next. More tools for work, study, and everyday documents are planned further ahead.</p>
		<div class="mt-8 divide-y border-y">
			{#each roadmap as item}
				<div class="grid gap-4 py-6 sm:grid-cols-[8rem_1fr] sm:items-center">
					<p class="flex items-center gap-2 text-sm font-medium">
						<span class={`size-2 rounded-full ${item.status}`}></span>{item.phase}
					</p>
					<ul class="flex flex-wrap">
						{#each item.items as entry}
							<li class="-mr-px -mb-px border bg-card px-3 py-1.5 text-[0.95rem] text-muted-foreground">{entry}</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>
</main>
