<svelte:head>
	<title>Barknote.top</title>
	<meta
		name="description"
		content="Barknote.top is the landing hub for a growing network of connected web tools in active development."
	/>
</svelte:head>

<div class="app-page">
	<main class="px-4 py-8">
	<div class="mx-auto w-full max-w-5xl space-y-4">

		<section class="card">
			<div class="card-header">
				<span class="card-title">Barknote Hub</span>
			</div>
			<div class="card-body">
				<header class="mb-4">
					<h1 class="text-2xl font-bold">A connected web tools hub, built and expanded in public.</h1>
				</header>
				<p class="text-sm leading-relaxed">
					Barknote.top is the launchpad for many connected web tools. Each app ships on its own
					subdomain, but they share one direction: fast UX, practical workflows, and continuous
					iteration.
				</p>
				<div class="hub-tags mt-4">
					<span>2 live apps</span>
					<span>Connected ecosystem</span>
					<span>Actively developing</span>
				</div>
			</div>
		</section>

		<section class="card" id="tools">
			<div class="card-header">
				<span class="card-title">Tool Subdomains</span>
			</div>
			<div class="card-body">
				<div class="hub-list">
					<article class="hub-row">
						<div>
							<h2 class="text-lg font-bold">Email Signature Maker</h2>
							<p class="mt-1 text-sm">A system for creating professional email signatures. Supports typst and html output.</p>
							<p class="hub-subdomain mt-2">email.barknote.top</p>
						</div>
						<button
							type="button"
							class="btn"
							onclick={() => window.open('https://email.barknote.top', '_blank', 'noopener,noreferrer')}
						>
							Launch
						</button>
					</article>

					<article class="hub-row">
						<div>
							<h2 class="text-lg font-bold">Resume Builder</h2>
							<p class="mt-1 text-sm">A typst-based resume builder that generates pdf output.</p>
							<p class="hub-subdomain mt-2">rg.barknote.top</p>
						</div>
						<button
							type="button"
							class="btn"
							onclick={() => window.open('https://rg.barknote.top', '_blank', 'noopener,noreferrer')}
						>
							Launch
						</button>
					</article>
				</div>
			</div>
		</section>

		<section class="card" id="roadmap">
			<div class="card-header">
				<span class="card-title">What Is Coming Next</span>
			</div>
			<div class="card-body">
				<div class="grid gap-2 md:grid-cols-3">
					<article class="hub-panel">
						<h3 class="font-bold">New connected tools</h3>
						<p class="mt-2 text-sm">Expand to include other typst-based applications.</p>
					</article>
					<article class="hub-panel">
						<h3 class="font-bold">Unified user experience</h3>
						<p class="mt-2 text-sm">Create a consistent interface and interaction model across all tools.</p>
					</article>
					<article class="hub-panel">
						<h3 class="font-bold">Continuous improvement</h3>
						<p class="mt-2 text-sm">Regularly update and enhance the tools based on user feedback and technological advancements.</p>
					</article>
				</div>
			</div>
		</section>

	</div>
	</main>

	<footer class="site-footer">
		<span>{new Date().getFullYear()} · Barknote.top</span>
	</footer>
</div>
