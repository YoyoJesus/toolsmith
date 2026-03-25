<svelte:head>
	<title>Barknote.top</title>
	<meta
		name="description"
		content="Barknote.top is the landing hub for a growing network of connected web tools in active development."
	/>
</svelte:head>

<div class="xp-page px-4 pb-10 pt-6" id="home">
	<div class="mx-auto w-full max-w-5xl space-y-4">
		<section class="xp-window">
			<div class="xp-titlebar">
				<div class="xp-titlebar-text">
					<span class="xp-titlebar-dot" aria-hidden="true"></span>
					<span>Barknote Hub</span>
				</div>
				<div class="xp-window-actions" aria-hidden="true">
					<span class="xp-window-btn">_</span>
					<span class="xp-window-btn">[]</span>
					<span class="xp-window-btn">X</span>
				</div>
			</div>

			<div class="xp-window-body">
				<header class="mb-4 flex flex-wrap items-center justify-between gap-3">
					<h1 class="text-2xl font-bold">A connected web tools hub, built and expanded in public.</h1>
					<nav class="flex items-center gap-3 text-sm">
						<a class="xp-link" href="/tools">Tools</a>
						<a class="xp-link" href="/roadmap">Roadmap</a>
					</nav>
				</header>

				<p class="text-sm leading-relaxed">
					Barknote.top is the launchpad for many connected web tools. Each app ships on its own
					subdomain, but they share one direction: fast UX, practical workflows, and continuous
					iteration.
				</p>

				<div class="mt-4 flex flex-wrap gap-2 text-xs">
					<span class="xp-card">3 live apps</span>
					<span class="xp-card">Connected ecosystem</span>
					<span class="xp-card">Actively developing</span>
				</div>
			</div>
		</section>

		<section class="xp-window" id="tools" aria-label="Tool subdomains">
			<div class="xp-titlebar">
				<div class="xp-titlebar-text">
					<span class="xp-titlebar-dot" aria-hidden="true"></span>
					<span>Tool Subdomains</span>
				</div>
			</div>
			<div class="xp-window-body">
				<div class="xp-list">
					<article class="xp-card grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
						<div>
							<h2 class="text-lg font-bold">Email Signature Maker</h2>
							<p class="mt-1 text-sm">A profile-focused utility in the Barknote network for fast signature generation.</p>
							<p class="xp-muted mt-2">email.barknote.top</p>
						</div>
						<a class="xp-link text-sm" href="https://email.barknote.top" rel="noreferrer" target="_blank">Launch</a>
					</article>

					<article class="xp-card grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
						<div>
							<h2 class="text-lg font-bold">Resume Builder</h2>
							<p class="mt-1 text-sm">A document workflow tool that complements the profile suite and ships independently.</p>
							<p class="xp-muted mt-2">rg.barknote.top</p>
						</div>
						<a class="xp-link text-sm" href="https://rg.barknote.top" rel="noreferrer" target="_blank">Launch</a>
					</article>

					<article class="xp-card grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
						<div>
							<h2 class="text-lg font-bold">Game</h2>
							<p class="mt-1 text-sm">A creative sandbox app in the same ecosystem, proving the platform can support diverse tools.</p>
							<p class="xp-muted mt-2">game.barknote.top</p>
						</div>
						<a class="xp-link text-sm" href="https://game.barknote.top" rel="noreferrer" target="_blank">Launch</a>
					</article>
				</div>
			</div>
		</section>

		<section class="xp-window" id="roadmap">
			<div class="xp-titlebar">
				<div class="xp-titlebar-text">
					<span class="xp-titlebar-dot" aria-hidden="true"></span>
					<span>What Is Coming Next</span>
				</div>
			</div>
			<div class="xp-window-body">
				<div class="grid gap-2 md:grid-cols-3">
					<article class="xp-card">
						<h3 class="font-bold">New connected tools</h3>
						<p class="mt-2 text-sm">Ship more focused web apps that plug into the Barknote ecosystem.</p>
					</article>
					<article class="xp-card">
						<h3 class="font-bold">Shared design language</h3>
						<p class="mt-2 text-sm">Keep tools recognizable as one family while preserving product-specific workflows.</p>
					</article>
					<article class="xp-card">
						<h3 class="font-bold">Fast shipping cadence</h3>
						<p class="mt-2 text-sm">Iterate quickly, keep performance strong, and release improvements continuously.</p>
					</article>
				</div>
			</div>
		</section>

		<footer class="px-2 text-xs text-white/90">
			<p>© {new Date().getFullYear()} Barknote.top · Tool hub</p>
		</footer>
	</div>
</div>
