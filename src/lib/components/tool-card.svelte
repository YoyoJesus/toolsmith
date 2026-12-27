<script lang="ts">
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import GithubIcon from './github-icon.svelte';
	import type { Tool } from '#lib/tools.ts';
	let { name, href, action, description, output, repository, illustration }: Tool = $props();
</script>

<article class={{ illustrated: illustration }}>
	<h3><a {href} target="_blank" rel="noreferrer">{name}</a></h3>
	<p>{description}</p>
	<div class="meta">
		<a class="open" {href} target="_blank" rel="noreferrer">{action}<ArrowRight size={17} /></a>
		{#if output}<span>{output}</span>{/if}
		{#if repository}
			<a
				class="source"
				href={repository}
				aria-label={`Source code for ${name} on GitHub`}
				title="View source on GitHub"
				target="_blank"
				rel="noreferrer"
			>
				<GithubIcon class="size-5" />
			</a>
		{/if}
	</div>
	{#if illustration}<img src={illustration} class="graph" alt="" width="620" height="240" />{/if}
</article>
