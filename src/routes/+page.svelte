<script lang="ts">
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import CreditCard from '@lucide/svelte/icons/credit-card';
	import FileText from '@lucide/svelte/icons/file-text';
	import Mail from '@lucide/svelte/icons/mail';
	import { Badge } from '$lib/components/ui/badge/index.js';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Card from '$lib/components/ui/card/index.js';

	const tools = [
		{ number: '01', name: 'Email signature', description: 'Build a consistent signature and copy it into your mail client.', domain: 'email.toolsmith.online', href: 'https://email.toolsmith.online', icon: Mail, output: 'HTML' },
		{ number: '02', name: 'Resume builder', description: 'Turn your experience into a clean, typeset resume.', domain: 'resume.toolsmith.online', href: 'https://resume.toolsmith.online', icon: FileText, output: 'PDF' },
		{ number: '03', name: 'Business cards', description: 'Make a print-ready card with the dimensions handled for you.', domain: 'card.toolsmith.online', href: 'https://card.toolsmith.online', icon: CreditCard, output: 'PDF' }
	];
</script>

<svelte:head>
	<title>Toolsmith — document tools</title>
	<meta name="description" content="Small, focused tools for making resumes, email signatures, and business cards." />
</svelte:head>

<main>
	<section class="mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
		<p class="section-label">Document tools, powered by Typst</p>
		<div class="mt-6 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-20">
			<h1 class="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-7xl lg:text-[5.5rem]">Make the document.<br />Skip the formatting.</h1>
			<div>
				<p class="text-muted-foreground text-lg leading-relaxed">Toolsmith is a set of small tools for documents that should look good without taking all afternoon.</p>
				<Button href="#tools" size="lg" class="mt-6">Browse the tools <ArrowRight data-icon="inline-end" /></Button>
			</div>
		</div>
	</section>

	<section id="tools" class="border-y">
		<div class="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
			<div class="mb-8 flex items-baseline justify-between gap-4">
				<h2 class="text-2xl font-semibold tracking-[-0.035em]">Available now</h2>
				<span class="section-label">3 tools</span>
			</div>
			<div class="grid gap-3 lg:grid-cols-3">
				{#each tools as tool}
					<Card.Root class="tool-card flex min-h-[19rem] flex-col bg-transparent">
						<Card.Header class="flex-row items-center justify-between pb-8">
							<span class="font-mono text-xs text-muted-foreground">{tool.number}</span>
							<tool.icon class="size-5" strokeWidth={1.7} />
						</Card.Header>
						<Card.Content class="flex flex-1 flex-col">
							<div class="flex items-center gap-2"><Card.Title class="text-xl">{tool.name}</Card.Title><Badge variant="outline">{tool.output}</Badge></div>
							<Card.Description class="mt-3 text-base leading-relaxed">{tool.description}</Card.Description>
							<div class="mt-auto pt-8">
								<p class="mb-3 font-mono text-xs text-muted-foreground">{tool.domain}</p>
								<Button href={tool.href} target="_blank" rel="noreferrer" variant="outline" class="w-full justify-between">Open <ArrowUpRight data-icon="inline-end" /></Button>
							</div>
						</Card.Content>
					</Card.Root>
				{/each}
			</div>
		</div>
	</section>

	<section class="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
		<div><p class="section-label">Why Typst</p><h2 class="mt-4 text-3xl font-semibold tracking-[-0.045em]">Good defaults make better documents.</h2></div>
		<div class="grid gap-8 sm:grid-cols-3">
			<div><span class="font-mono text-xs text-primary">01</span><h3 class="mt-3 font-semibold">Structured</h3><p class="mt-2 text-sm leading-relaxed text-muted-foreground">You fill in fields instead of nudging text boxes around.</p></div>
			<div><span class="font-mono text-xs text-primary">02</span><h3 class="mt-3 font-semibold">Consistent</h3><p class="mt-2 text-sm leading-relaxed text-muted-foreground">Spacing and type stay correct as the content changes.</p></div>
			<div><span class="font-mono text-xs text-primary">03</span><h3 class="mt-3 font-semibold">Portable</h3><p class="mt-2 text-sm leading-relaxed text-muted-foreground">Export a finished file you can send, print, or paste.</p></div>
		</div>
	</section>
</main>
