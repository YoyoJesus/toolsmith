<svelte:head>
	<title>Barknote.top</title>
	<meta
		name="description"
		content="Barknote.top is the landing hub for a growing network of connected web tools in active development."
	/>
</svelte:head>

<div class="xp-page win7 px-4 pb-10 pt-6" id="home">
	<div class="mx-auto w-full max-w-5xl space-y-4">
		<section class="window active">
			<div class="title-bar">
				<div class="title-bar-text">Barknote Hub</div>
				<div class="title-bar-controls">
					<button aria-label="Minimize"></button>
					<button aria-label="Maximize"></button>
					<button aria-label="Close"></button>
				</div>
			</div>

			<div class="window-body has-space">
				<header class="mb-4 flex flex-wrap items-center justify-between gap-3">
					<h1 class="text-2xl font-bold">A connected web tools hub, built and expanded in public.</h1>
				</header>

				<p class="text-sm leading-relaxed">
					Barknote.top is the launchpad for many connected web tools. Each app ships on its own
					subdomain, but they share one direction: fast UX, practical workflows, and continuous
					iteration.
				</p>

				<div class="hub-tags mt-4">
					<span>3 live apps</span>
					<span>Connected ecosystem</span>
					<span>Actively developing</span>
				</div>
			</div>
		</section>

		<section class="window active" id="tools" aria-label="Tool subdomains">
			<div class="title-bar">
				<div class="title-bar-text">Tool Subdomains</div>
			</div>
			<div class="window-body has-space">
				<div class="hub-list">
					<article class="hub-row">
						<div>
							<h2 class="text-lg font-bold">Email Signature Maker</h2>
							<p class="mt-1 text-sm">A profile-focused utility in the Barknote network for fast signature generation.</p>
							<p class="hub-subdomain mt-2">email.barknote.top</p>
						</div>
						<button
							type="button"
							onclick={() => window.open('https://email.barknote.top', '_blank', 'noopener,noreferrer')}
						>
							Launch
						</button>
					</article>

					<article class="hub-row">
						<div>
							<h2 class="text-lg font-bold">Resume Builder</h2>
							<p class="mt-1 text-sm">A document workflow tool that complements the profile suite and ships independently.</p>
							<p class="hub-subdomain mt-2">rg.barknote.top</p>
						</div>
						<button
							type="button"
							onclick={() => window.open('https://rg.barknote.top', '_blank', 'noopener,noreferrer')}
						>
							Launch
						</button>
					</article>

					<article class="hub-row">
						<div>
							<h2 class="text-lg font-bold">Game</h2>
							<p class="mt-1 text-sm">A creative sandbox app in the same ecosystem, proving the platform can support diverse tools.</p>
							<p class="hub-subdomain mt-2">game.barknote.top</p>
						</div>
						<button
							type="button"
							onclick={() => window.open('https://game.barknote.top', '_blank', 'noopener,noreferrer')}
						>
							Launch
						</button>
					</article>
				</div>
			</div>
		</section>

		<section class="window active" id="roadmap">
			<div class="title-bar">
				<div class="title-bar-text">What Is Coming Next</div>
			</div>
			<div class="window-body has-space">
				<div class="grid gap-2 md:grid-cols-3">
					<article class="hub-panel">
						<h3 class="font-bold">New connected tools</h3>
						<p class="mt-2 text-sm">Ship more focused web apps that plug into the Barknote ecosystem.</p>
					</article>
					<article class="hub-panel">
						<h3 class="font-bold">Shared design language</h3>
						<p class="mt-2 text-sm">Keep tools recognizable as one family while preserving product-specific workflows.</p>
					</article>
					<article class="hub-panel">
						<h3 class="font-bold">Fast shipping cadence</h3>
						<p class="mt-2 text-sm">Iterate quickly, keep performance strong, and release improvements continuously.</p>
					</article>
				</div>
			</div>
		</section>

		<footer class="px-2 text-xs text-white/90">
			<p>{new Date().getFullYear()} Barknote.top · Tool hub</p>
		</footer>
	</div>
</div>
