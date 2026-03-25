<svelte:head>
	<title>Barknote.top | Tools</title>
	<meta name="description" content="Browse the connected Barknote web tools and jump into each active app." />
</svelte:head>

<div class="xp-page win7 px-4 pb-10 pt-6">
	<div class="mx-auto w-full max-w-5xl">
		<section class="window active">
			<div class="title-bar">
				<div class="title-bar-text">Barknote Tools</div>
				<div class="title-bar-controls">
					<button aria-label="Minimize"></button>
					<button aria-label="Maximize"></button>
					<button aria-label="Close"></button>
				</div>
			</div>

			<div class="window-body has-space">
				<header class="mb-4 flex items-center justify-between gap-3">
					<h1 class="text-2xl font-bold">Connected Tools</h1>
					<button type="button" onclick={() => (window.location.href = '/')}>Back to home</button>
				</header>

				<p class="mb-4 text-sm">
					This is the directory for the Barknote ecosystem: separate apps, one connected platform.
				</p>

				<section class="hub-list" aria-label="Tool links">
					<article class="hub-row">
						<div>
							<p class="hub-subdomain">email.barknote.top</p>
							<p class="mt-1 text-lg font-bold">Email Signature Maker</p>
							<p class="mt-1 text-sm">Identity and profile workflow app.</p>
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
							<p class="hub-subdomain">rg.barknote.top</p>
							<p class="mt-1 text-lg font-bold">Resume Builder</p>
							<p class="mt-1 text-sm">Career document creation workflow app.</p>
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
							<p class="hub-subdomain">game.barknote.top</p>
							<p class="mt-1 text-lg font-bold">Game</p>
							<p class="mt-1 text-sm">Experimental interactive app in the network.</p>
						</div>
						<button
							type="button"
							onclick={() => window.open('https://game.barknote.top', '_blank', 'noopener,noreferrer')}
						>
							Launch
						</button>
					</article>
				</section>
			</div>
		</section>
	</div>
</div>
