<script lang="ts">
	import type { Component } from 'svelte';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import Github from '$lib/components/github-icon.svelte';

	let {
		name,
		description,
		domain,
		href,
		output,
		icon: Icon,
		repository
	}: {
		name: string;
		description: string;
		domain: string;
		href: string;
		output: string;
		icon: Component<{ class?: string; strokeWidth?: number }>;
		repository?: string;
	} = $props();
</script>

<article class="group relative flex flex-col rounded-2xl border bg-card p-6 transition-colors hover:border-input">
	<div class="flex items-center justify-between">
		<span class="grid size-11 place-items-center rounded-xl bg-secondary text-primary ring-1 ring-white/5">
			<Icon class="size-5" strokeWidth={1.8} />
		</span>
		<span class="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">{output}</span>
	</div>
	<h3 class="mt-6 text-xl font-semibold tracking-[-0.025em]">
		<a {href} target="_blank" rel="noreferrer" class="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none">
			{name}
		</a>
	</h3>
	<p class="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{description}</p>
	<div class="mt-8 flex items-center justify-between gap-3 border-t pt-4 text-sm">
		<span class="flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors group-hover:text-foreground">
			{domain}
			<ArrowUpRight class="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
		</span>
		{#if repository}
			<a
				href={repository}
				target="_blank"
				rel="noreferrer"
				class="relative z-10 flex items-center gap-1.5 rounded-full px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
				aria-label={`Source code for ${name}`}
			>
				<Github class="size-3.5" /> Source
			</a>
		{/if}
	</div>
</article>

<style>
	article:has(h3 a:focus-visible) {
		outline: 2px solid var(--ring);
		outline-offset: 3px;
	}
</style>
