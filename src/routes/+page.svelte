<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import Play from '@lucide/svelte/icons/play';
	import ToolCard from '$lib/components/tool-card.svelte';
	import { tools, upcoming } from '$lib/tools';
	const later = [
		'Cover letters',
		'Reference sheets',
		'Invoices',
		'Formal letters',
		'Lab reports',
		'Notes',
		'Posters',
		'Agendas'
	];
	let movie: HTMLDialogElement;
	let film: HTMLVideoElement;
	function watch() {
		movie.showModal();
		// Native playback controls remain available if autoplay is blocked.
		void film.play().catch(() => {});
	}
</script>

<svelte:head>
	<title>Toolsmith: document tools</title>
	<meta
		name="description"
		content="Free tools for resumes, email signatures, and business cards. Project reports, event certificates, and event badges are coming next."
	/>
</svelte:head>
<div class="hero">
	<img class="landscape" src="/forge.webp" alt="" fetchpriority="high" />
	<header>
		<a class="logo" href="/" aria-label="Toolsmith home">
			<img src={favicon} alt="" width="40" height="28" />Toolsmith
		</a>
		<nav aria-label="Primary navigation"><a href="#tools">Tools</a><a href="#roadmap">Roadmap</a></nav>
	</header>
	<h1>Toolsmith</h1>
	<p>Free tools for professional development</p>
	<button class="watch" onclick={watch}><Play size={14} fill="currentColor" />Watch overview</button>
</div>
<main>
	<section id="tools" class="tiles" aria-label="Available tools">
		{#each tools as tool}<ToolCard {...tool} />{/each}
	</section>
	<section id="roadmap">
		<h2>Roadmap</h2>
		<h3 class="next">Up next</h3>
		<div class="tiles upcoming">
			{#each upcoming as tool}
				<article>
					<h3>{tool.name}</h3>
					<p>{tool.description}</p>
					<div class="meta"><span>{tool.output}</span></div>
				</article>
			{/each}
		</div>
		<div class="later">
			<h3>Further ahead</h3>
			<ul>
				{#each later as name}<li>{name}</li>{/each}
			</ul>
		</div>
	</section>
</main>
<dialog bind:this={movie} aria-label="Toolsmith overview" onclose={() => film.pause()}>
	<button onclick={() => movie.close()}>Close</button>
	<video
		bind:this={film}
		preload="none"
		playsinline
		controls
		src="/video/toolsmith-overview.mp4"
		poster="/video/toolsmith-overview.jpg"
		aria-label="Toolsmith overview"
	>
		<track kind="captions" src="/video/toolsmith-overview.vtt" srclang="en" label="English" />
	</video>
</dialog>
