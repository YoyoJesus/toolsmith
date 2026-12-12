<script lang="ts">
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import GithubIcon from './github-icon.svelte';
	import type { tools } from '$lib/tools';
	let { name, href, action, description, output, repository }: (typeof tools)[number] = $props();
</script>

<article>
	<h3><a {href} target="_blank" rel="noreferrer">{name}</a></h3>
	<p>{description}</p>
	<div class="meta">
		<a class="open" {href} target="_blank" rel="noreferrer">{action}<ArrowRight size={17} /></a>
		<span>{output}</span>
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
	</div>
</article>
