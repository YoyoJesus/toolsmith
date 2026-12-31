<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import { tick } from 'svelte';
	import Play from '@lucide/svelte/icons/play';
	import ToolCard from '#lib/components/tool-card.svelte';
	import { documentTools, jobTracker, dependencyDomino, upcoming } from '#lib/tools.ts';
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
	const overview = { title: 'Document tools overview', file: 'toolsmith-overview' };
	const launch = { title: 'Meet JobSmith', file: 'jobsmith-launch' };
	let showing = $state(overview);
	let movie: HTMLDialogElement;
	let film = $state<HTMLVideoElement>();
	async function watch(video: typeof overview) {
		showing = video;
		await tick();
		movie.showModal();
		// Native playback controls remain available if autoplay is blocked.
		void film?.play().catch(() => {});
	}
</script>

<svelte:head>
	<title>Toolsmith: free tools for work and projects</title>
	<meta
		name="description"
		content="Build a resume, email signature, business card, event certificate, or project report. Track job applications. Explore project dependencies with Dependency Domino."
	/>
</svelte:head>
<div class="hero">
	<picture>
		<source media="(max-width: 600px)" srcset="/forge-small.webp" />
		<img class="landscape" src="/forge.webp" alt="" fetchpriority="high" />
	</picture>
	<header>
		<a class="logo" href="/" aria-label="Toolsmith home">
			<img src={favicon} alt="" width="40" height="28" />Toolsmith
		</a>
		<nav aria-label="Primary navigation"><a href="#tools">Tools</a><a href="#roadmap">Roadmap</a></nav>
	</header>
	<h1>Toolsmith</h1>
	<p>Free tools for work and projects.</p>
	<div class="films">
		<button class="watch" onclick={() => watch(launch)}>
			<Play size={14} fill="currentColor" />New: {launch.title}
		</button>
		<button class="watch" onclick={() => watch(overview)}>
			<Play size={14} fill="currentColor" />{overview.title}
		</button>
	</div>
</div>
<main>
	<section id="tools" aria-label="Available tools">
		<h2>Professional development</h2>
		<div class="tiles">
			{#each documentTools as tool}<ToolCard {...tool} />{/each}
		</div>
		<h2>Job search</h2>
		<ToolCard {...jobTracker} />
		<h2>Developer tools</h2>
		<ToolCard {...dependencyDomino} />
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
<dialog bind:this={movie} aria-label={showing.title} onclose={() => film?.pause()}>
	<button onclick={() => movie.close()}>Close</button>
	{#key showing}
		<video
			bind:this={film}
			preload="none"
			playsinline
			controls
			src="/video/{showing.file}.mp4"
			poster="/video/{showing.file}.jpg"
			aria-label={showing.title}
		>
			<track kind="captions" src="/video/{showing.file}.vtt" srclang="en" label="English" />
		</video>
	{/key}
</dialog>
