<svelte:head>
	<title>Toolsmith | Tools</title>
	<meta name="description" content="Browse the connected Toolsmith web tools and jump into each active app." />
</svelte:head>

<div class="app-page px-4 pb-10 pt-6">
	<div class="mx-auto w-full max-w-5xl">
		<div class="card">
			<div class="card-header">
				<span class="card-title">Toolsmith Tools</span>
			</div>

			<div class="card-body">
				<header class="mb-4 flex items-center justify-between gap-3">
					<h1 class="text-2xl font-bold">Connected Tools</h1>
					<button type="button" class="btn" onclick={() => (window.location.href = '/')}>Back to home</button>
				</header>

				<p class="mb-4 text-sm">
					This is the directory for the Toolsmith ecosystem: separate apps, one connected platform.
				</p>

				<section class="hub-list" aria-label="Tool links">
					<article class="hub-row">
						<div>
							<p class="hub-subdomain">email.toolsmith.online</p>
							<p class="mt-1 text-lg font-bold">Email Signature Maker</p>
							<p class="mt-1 text-sm">Identity and profile workflow app.</p>
						</div>
						<button
							type="button"
							class="btn"
							onclick={() => window.open('https://email.toolsmith.online', '_blank', 'noopener,noreferrer')}
						>
							Launch
						</button>
					</article>
					<article class="hub-row">
						<div>
							<p class="hub-subdomain">resume.toolsmith.online</p>
							<p class="mt-1 text-lg font-bold">Resume Builder</p>
							<p class="mt-1 text-sm">Career document creation workflow app.</p>
						</div>
						<button
							type="button"
							class="btn"
							onclick={() => window.open('https://resume.toolsmith.online', '_blank', 'noopener,noreferrer')}
						>
							Launch
						</button>
					</article>
					<article class="hub-row">
						<div>
							<p class="hub-subdomain">card.toolsmith.online</p>
							<p class="mt-1 text-lg font-bold">Business Card Generator</p>
							<p class="mt-1 text-sm">Print-ready business card creation workflow app.</p>
						</div>
						<button
							type="button"
							class="btn"
							onclick={() => window.open('https://card.toolsmith.online', '_blank', 'noopener,noreferrer')}
						>
							Launch
						</button>
					</article>
				</section>
			</div>
		</div>
	</div>
</div>
