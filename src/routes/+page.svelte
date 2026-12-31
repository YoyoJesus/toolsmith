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
	const overview = { title: 'Toolsmith overview', file: 'toolsmith-overview' };
	const launch = { title: 'Meet JobSmith', file: 'jobsmith-launch' };
	const url = 'https://www.toolsmith.online/';
	const title = 'Toolsmith: free document, job search, and developer tools';
	const description =
		'Free browser tools to make resumes, email signatures, business cards, certificates, and project reports, track job applications, and explore dependencies.';
	const image = `${url}og.jpg`;
	const imageAlt = 'Toolsmith: free document, job search, and developer tools, above a blacksmith forge at dusk';
	const website = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name: 'Toolsmith',
		url,
		description,
		inLanguage: 'en'
	});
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
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Toolsmith" />
	<meta property="og:locale" content="en_US" />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={image} />
	<meta property="og:image:type" content="image/jpeg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={imageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
	<meta name="twitter:image:alt" content={imageAlt} />
	{@html `<script type="application/ld+json">${website}</${'script'}>`}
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
	<h1>
		<span class="brand">Toolsmith</span>
		<span class="tagline">Free document, job search, and developer tools</span>
	</h1>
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
