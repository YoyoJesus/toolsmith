<script lang="ts">
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import type { tools } from '$lib/tools';
	let { name, href, action, description, output, repository }: (typeof tools)[number] = $props();
</script>

<article>
	<h3><a {href} target="_blank" rel="noreferrer">{name}</a></h3>
	<p>{description}</p>
	<div class="meta">
		<a class="open" {href} target="_blank" rel="noreferrer">{action}<ArrowUpRight size={17} /></a>
		<span>{output}</span>
		<a class="source" href={repository} aria-label={'Source code for ' + name} target="_blank" rel="noreferrer">
			Source
		</a>
	</div>
</article>
