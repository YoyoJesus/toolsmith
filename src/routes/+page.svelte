<script lang="ts">
	import CreditCard from '@lucide/svelte/icons/credit-card';
	import FileText from '@lucide/svelte/icons/file-text';
	import Mail from '@lucide/svelte/icons/mail';
	import ToolCard from '$lib/components/tool-card.svelte';

	const tools = [
		{ number: '01', name: 'Email signature', description: 'Build a consistent signature and copy it into your mail client.', domain: 'email.toolsmith.online', href: 'https://email.toolsmith.online', icon: Mail, output: 'HTML', repository: 'https://github.com/YoyoJesus/EmailSmith', accent: 'blue' as const },
		{ number: '02', name: 'Resume builder', description: 'Turn your experience into a clean, typeset resume.', domain: 'resume.toolsmith.online', href: 'https://resume.toolsmith.online', icon: FileText, output: 'PDF', repository: 'https://github.com/YoyoJesus/ResumeSmith', accent: 'orange' as const },
		{ number: '03', name: 'Business cards', description: 'Make a print-ready card with the dimensions handled for you.', domain: 'card.toolsmith.online', href: 'https://card.toolsmith.online', icon: CreditCard, output: 'PDF', accent: 'green' as const }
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
	<section class="mx-auto max-w-7xl px-5 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
		<div class="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-20">
			<h1 class="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-7xl lg:text-[5.5rem]">Make the document.<br />Skip the formatting.</h1>
			<p class="text-muted-foreground text-lg leading-relaxed">Toolsmith is a set of small, Typst-powered tools for documents that should look good without taking all afternoon.</p>
		</div>
	</section>

	<section id="tools" class="border-y">
		<div class="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
			<div class="grid gap-4 lg:grid-cols-3">
				{#each tools as tool}
					<ToolCard {...tool} />
				{/each}
			</div>
		</div>
	</section>

	<section id="roadmap" class="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
		<h2 class="sr-only">Roadmap</h2>
		<div class="grid gap-8 sm:grid-cols-[8rem_1fr_1fr_1fr]">
			<p class="section-label pt-1">Roadmap</p>
			{#each roadmap as item}
				<div class="border-t pt-4"><p class="font-mono text-xs text-primary">{item.phase}</p><p class="mt-3 text-sm leading-6 text-muted-foreground">{item.items}</p></div>
			{/each}
		</div>
	</section>
</main>
