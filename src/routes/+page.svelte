<svelte:head>
	<title>Barknote.top | Tools Hub</title>
	<meta
		name="description"
		content="Barknote.top is the launchpad for professional identity tools, including Email Signature Maker and Resume Builder."
	/>
</svelte:head>

<div class="relative overflow-hidden">
	<div
		class="pointer-events-none fixed inset-0 -z-10 opacity-80"
		style="background:
			radial-gradient(740px 320px at 18% 112%, rgba(217,70,239,0.20), transparent),
			radial-gradient(760px 320px at 86% -4%, rgba(139,92,246,0.18), transparent),
			radial-gradient(620px 260px at 55% 20%, rgba(56,189,248,0.10), transparent 60%),
			linear-gradient(to bottom, rgba(255,255,255,0.05), transparent 35%);"
		aria-hidden="true"
	></div>

	<div class="mx-auto w-full max-w-5xl px-4 pb-10 pt-4" id="home">
		<header
			class="sticky top-3 z-20 flex items-center justify-between gap-3 rounded-2xl border border-surface-600/40 bg-surface-900/60 px-4 py-3 backdrop-blur"
		>
			<a href="#home" class="flex items-center gap-3 font-semibold tracking-tight">
				<span
					class="h-3.5 w-3.5 rounded-full"
					style="background: radial-gradient(circle at 30% 30%, #ecfeff 0%, #4dd0ff 55%, #1c7aa3 100%); box-shadow: 0 0 18px rgba(77,208,255,0.45);"
				></span>
				<span>Barknote.top</span>
			</a>

			<nav class="flex items-center gap-3 text-sm text-surface-200">
				<a class="hover:text-white" href="#tools">Tools</a>
				<a class="hover:text-white" href="#roadmap">Roadmap</a>
				<a
					class="rounded-full border border-primary-500/40 bg-primary-500/15 px-3 py-1 font-semibold text-primary-200 hover:bg-primary-500/20"
					href="#tools"
					>Open Hub</a
				>
			</nav>
		</header>

		<section class="mt-4 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
			<div class="rounded-3xl border border-surface-600/35 bg-surface-950/60 p-6 backdrop-blur">
				<p class="text-xs font-semibold uppercase tracking-[0.18em] text-primary-200">Barknote Network</p>
				<h1 class="mt-3 text-balance text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
					Launch focused tools for your online profile.
				</h1>
				<p class="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-surface-200 md:text-lg">
					Email signatures and resumes, each on its own fast subdomain. Tight UX, quick exports, and
					zero fluff.
				</p>

				<div class="mt-6 flex flex-wrap gap-3">
					<a
						class="rounded-2xl bg-primary-500 px-5 py-3 font-semibold text-surface-900 hover:bg-primary-400"
						href="#tools"
						>Open tools</a
					>
					<a
						class="rounded-2xl border border-surface-600/50 bg-surface-900/40 px-5 py-3 font-semibold text-surface-50 hover:bg-surface-900/60"
						href="#roadmap"
						>Roadmap</a
					>
				</div>

				<div class="mt-5 flex flex-wrap gap-2">
					<span
						class="rounded-full border border-primary-500/30 bg-primary-500/10 px-3 py-1 text-xs text-primary-100"
						>2 live tools</span
					>
					<span
						class="rounded-full border border-primary-500/30 bg-primary-500/10 px-3 py-1 text-xs text-primary-100"
						>Subdomain-first</span
					>
					<span
						class="rounded-full border border-primary-500/30 bg-primary-500/10 px-3 py-1 text-xs text-primary-100"
						>More soon</span
					>
				</div>
			</div>

			<aside class="rounded-3xl border border-surface-600/35 bg-surface-950/60 p-5 backdrop-blur">
				<p class="text-xs font-semibold uppercase tracking-[0.18em] text-primary-200">Current lineup</p>
				<div class="mt-4 grid gap-3">
					<div class="rounded-2xl border border-surface-600/35 bg-surface-950/40 p-4">
						<p class="font-mono text-xs text-surface-300">email.barknote.top</p>
						<p class="mt-1 font-semibold">Email Signature Maker</p>
					</div>
					<div class="rounded-2xl border border-surface-600/35 bg-surface-950/40 p-4">
						<p class="font-mono text-xs text-surface-300">rg.barknote.top</p>
						<p class="mt-1 font-semibold">Resume Builder</p>
					</div>
					<div class="rounded-2xl border border-surface-600/35 bg-surface-950/40 p-4">
						<p class="font-mono text-xs text-surface-300">game.barknote.top</p>
						<p class="mt-1 font-semibold">Game</p>
					</div>
				</div>
				<p class="mt-4 text-sm text-surface-200">Aero gloss, product-first layout.</p>
			</aside>
		</section>

		<section
			class="mt-4 rounded-3xl border border-surface-600/35 bg-surface-950/60 p-2 backdrop-blur"
			id="tools"
			aria-label="Tool subdomains"
		>
			<article
				class="grid items-center gap-3 rounded-2xl border border-surface-600/35 bg-surface-950/40 px-5 py-4 transition hover:-translate-y-0.5 hover:bg-surface-950/55 md:grid-cols-[1fr_auto_auto]"
			>
				<div>
					<p class="text-xs font-semibold uppercase tracking-[0.18em] text-primary-200">Live</p>
					<h2 class="mt-1 text-lg font-semibold tracking-tight">Email Signature Maker</h2>
					<p class="mt-1 text-sm text-surface-200">
						Live preview, role stack, and one-click copy for signature, HTML, and Typst.
					</p>
				</div>
				<p
					class="w-fit rounded-xl border border-primary-500/30 bg-primary-500/10 px-3 py-1 font-mono text-xs text-primary-100"
				>
					email.barknote.top
				</p>
				<a
					class="w-fit rounded-xl bg-primary-500 px-4 py-2 text-sm font-semibold text-surface-900 hover:bg-primary-400"
					href="https://email.barknote.top"
					rel="noreferrer"
					target="_blank"
					>Launch</a
				>
			</article>

			<article
				class="mt-2 grid items-center gap-3 rounded-2xl border border-surface-600/35 bg-surface-950/40 px-5 py-4 transition hover:-translate-y-0.5 hover:bg-surface-950/55 md:grid-cols-[1fr_auto_auto]"
			>
				<div>
					<p class="text-xs font-semibold uppercase tracking-[0.18em] text-primary-200">Live</p>
					<h2 class="mt-1 text-lg font-semibold tracking-tight">Resume Builder</h2>
					<p class="mt-1 text-sm text-surface-200">
						Professional resume sections with layout, font, and color controls for polished output.
					</p>
				</div>
				<p
					class="w-fit rounded-xl border border-primary-500/30 bg-primary-500/10 px-3 py-1 font-mono text-xs text-primary-100"
				>
					rg.barknote.top
				</p>
				<a
					class="w-fit rounded-xl bg-primary-500 px-4 py-2 text-sm font-semibold text-surface-900 hover:bg-primary-400"
					href="https://rg.barknote.top"
					rel="noreferrer"
					target="_blank"
					>Launch</a
				>
			</article>

			<article
				class="mt-2 grid items-center gap-3 rounded-2xl border border-surface-600/35 bg-surface-950/40 px-5 py-4 transition hover:-translate-y-0.5 hover:bg-surface-950/55 md:grid-cols-[1fr_auto_auto]"
			>
				<div>
					<p class="text-xs font-semibold uppercase tracking-[0.18em] text-primary-200">Live</p>
					<h2 class="mt-1 text-lg font-semibold tracking-tight">Game</h2>
					<p class="mt-1 text-sm text-surface-200">
						A lightweight in-browser game experience hosted as its own subdomain tool.
					</p>
				</div>
				<p
					class="w-fit rounded-xl border border-primary-500/30 bg-primary-500/10 px-3 py-1 font-mono text-xs text-primary-100"
				>
					game.barknote.top
				</p>
				<a
					class="w-fit rounded-xl bg-primary-500 px-4 py-2 text-sm font-semibold text-surface-900 hover:bg-primary-400"
					href="https://game.barknote.top"
					rel="noreferrer"
					target="_blank"
					>Launch</a
				>
			</article>

			<article
				class="mt-2 grid items-center gap-3 rounded-2xl border border-surface-600/40 bg-surface-900/25 px-5 py-4 opacity-85 md:grid-cols-[1fr_auto_auto]"
			>
				<div>
					<p class="text-xs font-semibold uppercase tracking-[0.18em] text-surface-300">Upcoming</p>
					<h2 class="mt-1 text-lg font-semibold tracking-tight">More subdomains soon</h2>
					<p class="mt-1 text-sm text-surface-200">New focused tools will ship with the same speed-first UX.</p>
				</div>
				<p
					class="w-fit rounded-xl border border-surface-600/40 bg-surface-900/40 px-3 py-1 font-mono text-xs text-surface-200"
				>
					coming-soon.barknote.top
				</p>
				<a
					class="w-fit rounded-xl border border-surface-600/50 bg-surface-900/40 px-4 py-2 text-sm font-semibold text-surface-50 hover:bg-surface-900/60"
					href="#roadmap"
					>View plan</a
				>
			</article>
		</section>

		<section
			class="mt-4 rounded-3xl border border-surface-600/35 bg-surface-950/60 p-6 backdrop-blur"
			id="roadmap"
		>
			<h3 class="text-lg font-semibold tracking-tight">What is coming next</h3>
			<div class="mt-4 grid gap-3 md:grid-cols-3">
				<article class="rounded-2xl border border-surface-600/40 bg-surface-900/40 p-4">
					<h4 class="font-semibold">Creator-focused launches</h4>
					<p class="mt-2 text-sm text-surface-200">
						More professional profile and portfolio tools are planned under new subdomains.
					</p>
				</article>
				<article class="rounded-2xl border border-surface-600/40 bg-surface-900/40 p-4">
					<h4 class="font-semibold">Unified output style</h4>
					<p class="mt-2 text-sm text-surface-200">
						Consistent visual language across tools while preserving each tool's specialized workflow.
					</p>
				</article>
				<article class="rounded-2xl border border-surface-600/40 bg-surface-900/40 p-4">
					<h4 class="font-semibold">Performance first</h4>
					<p class="mt-2 text-sm text-surface-200">Lean pages, fast load times, and clean interactions.</p>
				</article>
			</div>
		</section>

		<footer class="mt-5 text-center text-xs text-surface-300">
			<p>© {new Date().getFullYear()} Barknote.top · Tool hub</p>
		</footer>
	</div>
</div>
