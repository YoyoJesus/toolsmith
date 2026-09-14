<script lang="ts">
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import CreditCard from '@lucide/svelte/icons/credit-card';
	import FileText from '@lucide/svelte/icons/file-text';
	import Mail from '@lucide/svelte/icons/mail';
	import ToolCard from '$lib/components/tool-card.svelte';
	import { Button } from '$lib/components/ui/button/index.js';

	const tools = [
		{ number: '01', name: 'Email signature', description: 'Create a consistent signature and export HTML for your mail client.', href: 'https://email.toolsmith.online', domain: 'email.toolsmith.online', icon: Mail, output: 'HTML', repository: 'https://github.com/YoyoJesus/EmailSmith', accent: 'blue' as const },
		{ number: '02', name: 'Resume builder', description: 'Enter your career details and export a clean, typeset resume.', href: 'https://resume.toolsmith.online', domain: 'resume.toolsmith.online', icon: FileText, output: 'PDF', repository: 'https://github.com/YoyoJesus/ResumeSmith', accent: 'orange' as const },
		{ number: '03', name: 'Business cards', description: 'Create a card at the correct print dimensions and export it as a PDF.', href: 'https://card.toolsmith.online', domain: 'card.toolsmith.online', icon: CreditCard, output: 'Print PDF', accent: 'green' as const }
	];
</script>

<svelte:head><title>Tools — Toolsmith</title><meta name="description" content="Browse the Toolsmith document tools." /></svelte:head>

<main class="mx-auto min-h-[calc(100dvh-8rem)] max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
	<Button variant="ghost" href="/" class="-ml-2 mb-12"><ArrowLeft data-icon="inline-start" /> Home</Button>
	<header class="grid gap-6 border-b pb-10 lg:grid-cols-2 lg:items-end">
		<div><p class="section-label">Directory</p><h1 class="mt-4 text-5xl font-semibold tracking-[-0.055em] sm:text-7xl">Tools</h1></div>
		<p class="max-w-lg text-lg leading-relaxed text-muted-foreground lg:justify-self-end">Each tool has one job. Add your content, adjust a few options, and export.</p>
	</header>

	<section class="grid gap-4 py-10 lg:grid-cols-3">
		{#each tools as tool}
			<ToolCard {...tool} />
		{/each}
	</section>
</main>
