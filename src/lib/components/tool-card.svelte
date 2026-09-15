<script lang="ts">
	import type { Component } from 'svelte';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import GitPullRequest from '@lucide/svelte/icons/git-pull-request';
	import { Button } from '$lib/components/ui/button/index.js';

	let {
		number,
		name,
		description,
		domain,
		href,
		output,
		icon: Icon,
		repository,
		tone = 'paper'
	}: {
		number: string;
		name: string;
		description: string;
		domain: string;
		href: string;
		output: string;
		icon: Component<{ class?: string; strokeWidth?: number }>;
		repository?: string;
		tone?: 'paper' | 'green';
	} = $props();

	const toneClasses = {
		paper: 'bg-[#f2f0e9] text-[#151515] border-[#f2f0e9]',
		green: 'bg-[#b7dc75] text-[#10150f] border-[#b7dc75]'
	};
</script>

<article class={`group flex min-h-[20rem] flex-col border transition-transform duration-200 hover:-translate-y-1 ${toneClasses[tone]}`}>
	<div class="flex items-center justify-between border-b border-black/25 px-6 py-4">
		<span class="font-mono text-xs text-black/55">{number} / 03</span>
		<span class="font-mono text-xs uppercase tracking-[0.08em] text-black/55">{output}</span>
	</div>
	<div class="flex flex-1 flex-col p-6">
		<Icon class="size-7" strokeWidth={1.6} />
		<h2 class="mt-8 text-3xl font-semibold tracking-[-0.045em]">{name}</h2>
		<p class="mt-3 max-w-sm text-base leading-6 text-black/65">{description}</p>
		<p class="mt-auto pt-8 font-mono text-xs text-black/55">{domain}</p>
	</div>
	<div class="flex items-center gap-1 border-t border-black/25 p-2">
		<Button href={href} target="_blank" rel="noreferrer" class="flex-1 justify-between bg-[#151515] text-[#f2f0e9] hover:bg-white hover:text-black">
			Open <ArrowUpRight data-icon="inline-end" />
		</Button>
		{#if repository}
			<Button href={repository} target="_blank" rel="noreferrer" variant="ghost" class="text-black/60 hover:bg-black/10 hover:text-black" aria-label={`Contribute to ${name}`}>
				<GitPullRequest data-icon="inline-start" /> Contribute
			</Button>
		{/if}
	</div>
</article>
