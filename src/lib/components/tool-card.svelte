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
		repository
	}: {
		number: string;
		name: string;
		description: string;
		domain: string;
		href: string;
		output: string;
		icon: Component<{ class?: string; strokeWidth?: number }>;
		repository?: string;
	} = $props();
</script>

<article class="group flex min-h-[18rem] flex-col border border-l-2 border-l-primary bg-card text-card-foreground transition-colors hover:border-primary/70 hover:border-l-primary">
	<div class="flex items-center justify-between border-b px-5 py-4">
		<span class="font-mono text-xs text-muted-foreground">{number} / 03</span>
		<Badge variant="outline" class="border-border bg-transparent font-mono text-[0.7rem] text-muted-foreground">{output}</Badge>
	</div>
	<div class="flex flex-1 flex-col p-5">
		<div class="flex items-center gap-3">
			<span class="grid size-9 place-items-center border border-border bg-secondary text-primary"><Icon class="size-4" strokeWidth={1.7} /></span>
			<h2 class="text-lg font-semibold tracking-[-0.02em]">{name}</h2>
		</div>
		<p class="mt-5 max-w-sm text-[0.95rem] leading-6 text-muted-foreground">{description}</p>
		<p class="mt-auto pt-8 font-mono text-xs text-muted-foreground">{domain}</p>
	</div>
	<div class="flex items-center gap-2 border-t p-3">
		<Button href={href} target="_blank" rel="noreferrer" class="flex-1 justify-between rounded-sm">
			Open <ArrowUpRight data-icon="inline-end" />
		</Button>
		{#if repository}
			<Button href={repository} target="_blank" rel="noreferrer" variant="ghost" class="rounded-sm text-muted-foreground hover:text-foreground" aria-label={`Contribute to ${name}`}>
				<GitPullRequest data-icon="inline-start" /> Contribute
			</Button>
		{/if}
	</div>
</article>
