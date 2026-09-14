<script lang="ts">
	import type { Component } from 'svelte';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import GitPullRequest from '@lucide/svelte/icons/git-pull-request';
	import { Badge } from '$lib/components/ui/badge/index.js';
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
		accent = 'blue'
	}: {
		number: string;
		name: string;
		description: string;
		domain: string;
		href: string;
		output: string;
		icon: Component<{ class?: string; strokeWidth?: number }>;
		repository?: string;
		accent?: 'blue' | 'orange' | 'green';
	} = $props();

	const accentClasses = {
		blue: 'bg-[#3157d5]',
		orange: 'bg-[#e06a36]',
		green: 'bg-[#2f8064]'
	};
</script>

<article class="group flex min-h-[22rem] flex-col overflow-hidden rounded-lg border bg-card shadow-[0_1px_0_rgba(27,30,36,0.04)] transition-[border-color,box-shadow] hover:border-foreground/60 hover:shadow-[0_5px_20px_rgba(27,30,36,0.08)]">
	<div class={`h-1 ${accentClasses[accent]}`}></div>
	<div class="flex items-center justify-between px-6 pt-6">
		<span class="font-mono text-xs text-muted-foreground">{number}</span>
		<span class="grid size-10 place-items-center rounded-md border bg-background"><Icon class="size-4" strokeWidth={1.7} /></span>
	</div>
	<div class="flex flex-1 flex-col px-6 pb-6 pt-8">
		<div class="flex items-center gap-2">
			<h2 class="text-xl font-semibold tracking-[-0.025em]">{name}</h2>
			<Badge variant="outline">{output}</Badge>
		</div>
		<p class="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">{description}</p>
		<p class="mt-auto pt-8 font-mono text-xs text-muted-foreground">{domain}</p>
	</div>
	<div class="flex gap-2 border-t bg-secondary/35 p-3">
		<Button href={href} target="_blank" rel="noreferrer" class="flex-1 justify-between">
			Open <ArrowUpRight data-icon="inline-end" />
		</Button>
		{#if repository}
			<Button href={repository} target="_blank" rel="noreferrer" variant="outline" aria-label={`Contribute to ${name}`}>
				<GitPullRequest data-icon="inline-start" /> Contribute
			</Button>
		{/if}
	</div>
</article>
