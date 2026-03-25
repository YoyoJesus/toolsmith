<svelte:head>
	<title>Barknote.top | Tools</title>
	<meta name="description" content="Browse the connected Barknote web tools and jump into each active app." />
</svelte:head>

<div class="xp-page px-4 pb-10 pt-6">
	<div class="mx-auto w-full max-w-5xl">
		<section class="xp-window">
			<div class="xp-titlebar">
				<div class="xp-titlebar-text">
					<span class="xp-titlebar-dot" aria-hidden="true"></span>
					<span>Barknote Tools</span>
				</div>
				<div class="xp-window-actions" aria-hidden="true">
					<span class="xp-window-btn">_</span>
					<span class="xp-window-btn">[]</span>
					<span class="xp-window-btn">X</span>
				</div>
			</div>

			<div class="xp-window-body">
				<header class="mb-4 flex items-center justify-between gap-3">
					<h1 class="text-2xl font-bold">Connected Tools</h1>
					<a class="xp-link text-sm" href="/">Back to home</a>
				</header>

				<p class="mb-4 text-sm">
					This is the directory for the Barknote ecosystem: separate apps, one connected platform.
				</p>

				<section class="xp-list" aria-label="Tool links">
					<a class="xp-card block" href="https://email.barknote.top" rel="noreferrer" target="_blank">
						<p class="xp-muted">email.barknote.top</p>
						<p class="mt-1 text-lg font-bold">Email Signature Maker</p>
						<p class="mt-1 text-sm">Identity and profile workflow app.</p>
					</a>
					<a class="xp-card block" href="https://rg.barknote.top" rel="noreferrer" target="_blank">
						<p class="xp-muted">rg.barknote.top</p>
						<p class="mt-1 text-lg font-bold">Resume Builder</p>
						<p class="mt-1 text-sm">Career document creation workflow app.</p>
					</a>
					<a class="xp-card block" href="https://game.barknote.top" rel="noreferrer" target="_blank">
						<p class="xp-muted">game.barknote.top</p>
						<p class="mt-1 text-lg font-bold">Game</p>
						<p class="mt-1 text-sm">Experimental interactive app in the network.</p>
					</a>
				</section>
			</div>
		</section>
	</div>
</div>
