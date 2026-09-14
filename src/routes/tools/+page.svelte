<script lang="ts">
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import CreditCard from '@lucide/svelte/icons/credit-card';
	import FileText from '@lucide/svelte/icons/file-text';
	import Mail from '@lucide/svelte/icons/mail';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';

	const tools = [
		{ number: '01', name: 'Email signature', description: 'Create a consistent signature and export HTML for your mail client.', href: 'https://email.toolsmith.online', domain: 'email.toolsmith.online', icon: Mail, output: 'HTML + Typst' },
		{ number: '02', name: 'Resume builder', description: 'Enter your career details and export a clean, typeset resume.', href: 'https://resume.toolsmith.online', domain: 'resume.toolsmith.online', icon: FileText, output: 'PDF' },
		{ number: '03', name: 'Business cards', description: 'Create a card at the correct print dimensions and export it as a PDF.', href: 'https://card.toolsmith.online', domain: 'card.toolsmith.online', icon: CreditCard, output: 'Print PDF' }
	];
</script>

<svelte:head><title>Tools — Toolsmith</title><meta name="description" content="Browse the Toolsmith document tools." /></svelte:head>

<main class="mx-auto min-h-[calc(100dvh-8rem)] max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
	<Button variant="ghost" href="/" class="-ml-2 mb-12"><ArrowLeft data-icon="inline-start" /> Home</Button>
	<header class="grid gap-6 border-b pb-10 lg:grid-cols-2 lg:items-end">
		<div><p class="section-label">Directory</p><h1 class="mt-4 text-5xl font-semibold tracking-[-0.055em] sm:text-7xl">Tools</h1></div>
		<p class="max-w-lg text-lg leading-relaxed text-muted-foreground lg:justify-self-end">Each tool has one job. Add your content, adjust a few options, and export.</p>
	</header>

	<section class="divide-y">
		{#each tools as tool}
			<Card.Root class="grid gap-5 rounded-none border-0 bg-transparent py-8 shadow-none sm:grid-cols-[3rem_1fr_auto] sm:items-center sm:gap-8">
				<div class="font-mono text-xs text-muted-foreground">{tool.number}</div>
				<Card.Content class="grid gap-4 p-0 md:grid-cols-[1fr_1.2fr] md:items-center">
					<div class="flex items-center gap-3"><tool.icon class="size-5" strokeWidth={1.7} /><Card.Title class="text-xl">{tool.name}</Card.Title></div>
					<div><Card.Description class="text-base leading-relaxed">{tool.description}</Card.Description><p class="mt-2 font-mono text-xs text-muted-foreground">{tool.domain} · {tool.output}</p></div>
				</Card.Content>
				<Button href={tool.href} target="_blank" rel="noreferrer" variant="outline">Open <ArrowUpRight data-icon="inline-end" /></Button>
			</Card.Root>
		{/each}
	</section>
</main>
