<script lang="ts">
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import CreditCard from '@lucide/svelte/icons/credit-card';
	import FileText from '@lucide/svelte/icons/file-text';
	import Mail from '@lucide/svelte/icons/mail';
	import { Button } from '$lib/components/ui/button/index.js';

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
	<section class="mx-auto max-w-7xl px-5 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
		<div class="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-20">
			<h1 class="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-7xl lg:text-[5.5rem]">Make the document.<br />Skip the formatting.</h1>
			<p class="text-muted-foreground text-lg leading-relaxed">Toolsmith is a set of small, Typst-powered tools for documents that should look good without taking all afternoon.</p>
		</div>
	</section>

	<section id="tools" class="border-y">
		<div class="mx-auto max-w-7xl px-5 sm:px-8">
			<div class="divide-y">
				{#each tools as tool}
					<article class="group grid gap-5 py-8 sm:grid-cols-[3rem_1fr_auto] sm:items-center sm:gap-8 lg:grid-cols-[3rem_0.8fr_1fr_auto]">
						<span class="font-mono text-xs text-muted-foreground">{tool.number}</span>
						<div class="flex items-center gap-4">
							<span class="grid size-10 place-items-center border bg-card"><tool.icon class="size-4" strokeWidth={1.7} /></span>
							<div><h2 class="font-semibold">{tool.name}</h2><p class="mt-1 font-mono text-xs text-muted-foreground">{tool.output}</p></div>
						</div>
						<div><p class="max-w-lg text-sm leading-relaxed text-muted-foreground">{tool.description}</p><p class="mt-2 font-mono text-xs text-muted-foreground">{tool.domain}</p></div>
						<Button href={tool.href} target="_blank" rel="noreferrer" variant="ghost" class="w-fit sm:justify-self-end">Open <ArrowUpRight data-icon="inline-end" /></Button>
					</article>
				{/each}
			</div>
		</div>
	</section>
</main>
