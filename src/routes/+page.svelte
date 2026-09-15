<script lang="ts">
	import CreditCard from '@lucide/svelte/icons/credit-card';
	import FileText from '@lucide/svelte/icons/file-text';
	import Mail from '@lucide/svelte/icons/mail';
	import ToolCard from '$lib/components/tool-card.svelte';

	const tools = [
		{ number: '01', name: 'Email signature', description: 'Build a consistent signature and copy it into your mail client.', domain: 'email.toolsmith.online', href: 'https://email.toolsmith.online', icon: Mail, output: 'HTML', repository: 'https://github.com/YoyoJesus/EmailSmith', tone: 'paper' as const },
		{ number: '02', name: 'Resume builder', description: 'Turn your experience into a clean, typeset resume.', domain: 'resume.toolsmith.online', href: 'https://resume.toolsmith.online', icon: FileText, output: 'PDF', repository: 'https://github.com/YoyoJesus/ResumeSmith', tone: 'green' as const },
		{ number: '03', name: 'Business cards', description: 'Make a print-ready card with the dimensions handled for you.', domain: 'card.toolsmith.online', href: 'https://card.toolsmith.online', icon: CreditCard, output: 'PDF' }
	];

	const roadmap = [
		{ phase: 'Now', items: 'Improve exports, accessibility, and navigation across the three existing tools.' },
		{ phase: 'Next', items: 'Cover letters, reference sheets, invoices, and formal letters.' },
		{ phase: 'Later', items: 'Certificates, event badges, lab reports, notes, posters, and agendas.' }
	];
</script>

<svelte:head>
	<title>Toolsmith — document tools</title>
	<meta name="description" content="Small, focused tools for making resumes, email signatures, and business cards." />
</svelte:head>

<main>
	<section class="mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
		<div class="grid gap-10 lg:grid-cols-[1.45fr_0.55fr] lg:items-end lg:gap-20">
			<h1 class="hero-title max-w-5xl">Make the document.<br /><span class="text-primary">Skip the formatting.</span></h1>
			<p class="max-w-md text-lg leading-relaxed text-muted-foreground">Small, focused tools for resumes, signatures, and business cards. Fill in the details; take the finished file.</p>
		</div>
	</section>

	<section id="tools" class="border-y border-border bg-[#0a0e0b]">
		<div class="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
			<div class="grid gap-3 lg:grid-cols-3">
				{#each tools as tool}
					<ToolCard {...tool} />
				{/each}
			</div>
		</div>
	</section>

	<section id="roadmap" class="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
		<h2 class="sr-only">Roadmap</h2>
		<div class="grid gap-8 sm:grid-cols-[8rem_1fr_1fr_1fr]">
			<p class="section-label pt-1">Roadmap</p>
			{#each roadmap as item}
				<div class="border-t pt-4"><p class="font-mono text-xs uppercase tracking-[0.08em] text-primary">{item.phase}</p><p class="mt-3 text-sm leading-6 text-muted-foreground">{item.items}</p></div>
			{/each}
		</div>
	</section>
</main>
