<svelte:head>
	<title>Barknote.top | Tools Hub</title>
	<meta
		name="description"
		content="Barknote.top is the launchpad for professional identity tools, including Email Signature Maker and Resume Builder."
	/>
</svelte:head>

<div class="relative overflow-hidden">
	<div
		class="pointer-events-none fixed inset-0 -z-10"
		style="background:
			radial-gradient(860px 420px at 15% 110%, rgba(0,194,255,0.26), transparent 64%),
			radial-gradient(700px 320px at 84% -6%, rgba(124,252,0,0.14), transparent 62%),
			radial-gradient(520px 260px at 74% 28%, rgba(255,179,71,0.10), transparent 64%),
			linear-gradient(to bottom, rgba(255,255,255,0.06), rgba(255,255,255,0.01) 28%, transparent 54%);"
		aria-hidden="true"
	></div>
	<div
		class="pointer-events-none fixed inset-0 -z-10 opacity-30"
		style="background-image: linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px); background-size: 42px 42px;"
		aria-hidden="true"
	></div>

	<div class="mx-auto w-full max-w-5xl px-4 pb-10 pt-4" id="home">
		<header
			class="sticky top-3 z-20 flex items-center justify-between gap-3 rounded-2xl border border-cyan-300/20 bg-slate-900/75 px-4 py-3 backdrop-blur-xl"
		>
			<a href="#home" class="flex items-center gap-3 font-semibold tracking-tight">
				<span
					class="h-3.5 w-3.5 rounded-full"
					style="background: radial-gradient(circle at 30% 30%, #ecfeff 0%, #67e8f9 42%, #00c2ff 75%, #0e7490 100%); box-shadow: 0 0 18px rgba(0,194,255,0.55);"
				></span>
				<span>Barknote.top</span>
			</a>

			<nav class="flex items-center gap-3 text-sm text-slate-300">
				<a class="hover:text-white" href="#tools">Tools</a>
				<a class="hover:text-white" href="#roadmap">Roadmap</a>
				<a
					class="rounded-full border border-cyan-300/40 bg-cyan-400/15 px-3 py-1 font-semibold text-cyan-200 hover:bg-cyan-300/25"
					href="#tools"
					>Open Hub</a
				>
			</nav>
		</header>

		<section class="mt-4 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
			<div class="relative rounded-3xl border border-cyan-300/20 bg-slate-900/80 p-6 backdrop-blur-xl">
				<div
					class="pointer-events-none absolute inset-0 rounded-3xl"
					style="background: linear-gradient(160deg, rgba(255,255,255,0.16), rgba(255,255,255,0.02) 35%, transparent 60%);"
				></div>
				<p class="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Barknote Network</p>
				<h1 class="mt-3 text-balance text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
					Launch focused tools for your online profile.
				</h1>
				<p class="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-slate-300 md:text-lg">
					Email signatures and resumes, each on its own fast subdomain. Tight UX, quick exports, and
					zero fluff.
				</p>

				<div class="mt-6 flex flex-wrap gap-3">
					<a
						class="rounded-2xl border border-cyan-300/50 bg-cyan-300/90 px-5 py-3 font-semibold text-slate-950 shadow-[0_0_28px_rgba(0,194,255,0.28)] transition hover:scale-[1.01] hover:bg-cyan-200"
						href="#tools"
						>Open tools</a
					>
					<a
						class="rounded-2xl border border-slate-600/60 bg-slate-900/45 px-5 py-3 font-semibold text-slate-100 transition hover:bg-slate-800/70"
						href="#roadmap"
						>Roadmap</a
					>
				</div>

				<div class="mt-5 flex flex-wrap gap-2">
					<span
						class="rounded-full border border-cyan-300/35 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-100"
						>2 live tools</span
					>
					<span
						class="rounded-full border border-lime-300/35 bg-lime-300/10 px-3 py-1 text-xs text-lime-100"
						>Subdomain-first</span
					>
					<span
						class="rounded-full border border-amber-300/35 bg-amber-300/10 px-3 py-1 text-xs text-amber-100"
						>More soon</span
					>
				</div>
			</div>

			<aside class="relative rounded-3xl border border-cyan-300/20 bg-slate-900/80 p-5 backdrop-blur-xl">
				<div
					class="pointer-events-none absolute inset-0 rounded-3xl"
					style="background: linear-gradient(160deg, rgba(255,255,255,0.13), rgba(255,255,255,0.02) 35%, transparent 60%);"
				></div>
				<p class="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Current lineup</p>
				<div class="mt-4 grid gap-3">
					<div class="rounded-2xl border border-slate-700/60 bg-slate-900/55 p-4">
						<p class="font-mono text-xs text-slate-400">email.barknote.top</p>
						<p class="mt-1 font-semibold">Email Signature Maker</p>
					</div>
					<div class="rounded-2xl border border-slate-700/60 bg-slate-900/55 p-4">
						<p class="font-mono text-xs text-slate-400">rg.barknote.top</p>
						<p class="mt-1 font-semibold">Resume Builder</p>
					</div>
					<div class="rounded-2xl border border-slate-700/60 bg-slate-900/55 p-4">
						<p class="font-mono text-xs text-slate-400">game.barknote.top</p>
						<p class="mt-1 font-semibold">Game</p>
					</div>
				</div>
				<p class="mt-4 text-sm text-slate-300">Aero gloss, product-first layout.</p>
			</aside>
		</section>

		<section
			class="mt-4 rounded-3xl border border-cyan-300/20 bg-slate-900/80 p-2 backdrop-blur-xl"
			id="tools"
			aria-label="Tool subdomains"
		>
			<article
				class="grid items-center gap-3 rounded-2xl border border-slate-700/60 bg-slate-900/55 px-5 py-4 transition hover:-translate-y-0.5 hover:bg-slate-800/75 md:grid-cols-[1fr_auto_auto]"
			>
				<div>
					<p class="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Live</p>
					<h2 class="mt-1 text-lg font-semibold tracking-tight">Email Signature Maker</h2>
					<p class="mt-1 text-sm text-slate-300">
						Live preview, role stack, and one-click copy for signature, HTML, and Typst.
					</p>
				</div>
				<p
					class="w-fit rounded-xl border border-cyan-300/35 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-100"
				>
					email.barknote.top
				</p>
				<a
					class="w-fit rounded-xl bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-200"
					href="https://email.barknote.top"
					rel="noreferrer"
					target="_blank"
					>Launch</a
				>
			</article>

			<article
				class="mt-2 grid items-center gap-3 rounded-2xl border border-slate-700/60 bg-slate-900/55 px-5 py-4 transition hover:-translate-y-0.5 hover:bg-slate-800/75 md:grid-cols-[1fr_auto_auto]"
			>
				<div>
					<p class="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Live</p>
					<h2 class="mt-1 text-lg font-semibold tracking-tight">Resume Builder</h2>
					<p class="mt-1 text-sm text-slate-300">
						Professional resume sections with layout, font, and color controls for polished output.
					</p>
				</div>
				<p
					class="w-fit rounded-xl border border-cyan-300/35 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-100"
				>
					rg.barknote.top
				</p>
				<a
					class="w-fit rounded-xl bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-200"
					href="https://rg.barknote.top"
					rel="noreferrer"
					target="_blank"
					>Launch</a
				>
			</article>

			<article
				class="mt-2 grid items-center gap-3 rounded-2xl border border-slate-700/60 bg-slate-900/55 px-5 py-4 transition hover:-translate-y-0.5 hover:bg-slate-800/75 md:grid-cols-[1fr_auto_auto]"
			>
				<div>
					<p class="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Live</p>
					<h2 class="mt-1 text-lg font-semibold tracking-tight">Game</h2>
					<p class="mt-1 text-sm text-slate-300">
						A lightweight in-browser game experience hosted as its own subdomain tool.
					</p>
				</div>
				<p
					class="w-fit rounded-xl border border-cyan-300/35 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-100"
				>
					game.barknote.top
				</p>
				<a
					class="w-fit rounded-xl bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-200"
					href="https://game.barknote.top"
					rel="noreferrer"
					target="_blank"
					>Launch</a
				>
			</article>

			<article
				class="mt-2 grid items-center gap-3 rounded-2xl border border-slate-700/65 bg-slate-900/45 px-5 py-4 opacity-90 md:grid-cols-[1fr_auto_auto]"
			>
				<div>
					<p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Upcoming</p>
					<h2 class="mt-1 text-lg font-semibold tracking-tight">More subdomains soon</h2>
					<p class="mt-1 text-sm text-slate-300">New focused tools will ship with the same speed-first UX.</p>
				</div>
				<p
					class="w-fit rounded-xl border border-slate-700/65 bg-slate-900/60 px-3 py-1 font-mono text-xs text-slate-300"
				>
					coming-soon.barknote.top
				</p>
				<a
					class="w-fit rounded-xl border border-slate-600/60 bg-slate-900/60 px-4 py-2 text-sm font-semibold text-slate-100 hover:bg-slate-800/75"
					href="#roadmap"
					>View plan</a
				>
			</article>
		</section>

		<section
			class="relative mt-4 rounded-3xl border border-cyan-300/20 bg-slate-900/80 p-6 backdrop-blur-xl"
			id="roadmap"
		>
			<div
				class="pointer-events-none absolute inset-0 rounded-3xl"
				style="background: linear-gradient(170deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02) 30%, transparent 58%);"
			></div>
			<h3 class="text-lg font-semibold tracking-tight">What is coming next</h3>
			<div class="mt-4 grid gap-3 md:grid-cols-3">
				<article class="rounded-2xl border border-slate-700/60 bg-slate-900/55 p-4">
					<h4 class="font-semibold">Creator-focused launches</h4>
					<p class="mt-2 text-sm text-slate-300">
						More professional profile and portfolio tools are planned under new subdomains.
					</p>
				</article>
				<article class="rounded-2xl border border-slate-700/60 bg-slate-900/55 p-4">
					<h4 class="font-semibold">Unified output style</h4>
					<p class="mt-2 text-sm text-slate-300">
						Consistent visual language across tools while preserving each tool's specialized workflow.
					</p>
				</article>
				<article class="rounded-2xl border border-slate-700/60 bg-slate-900/55 p-4">
					<h4 class="font-semibold">Performance first</h4>
					<p class="mt-2 text-sm text-slate-300">Lean pages, fast load times, and clean interactions.</p>
				</article>
			</div>
		</section>

		<footer class="mt-5 text-center text-xs text-slate-400">
			<p>© {new Date().getFullYear()} Barknote.top · Tool hub</p>
		</footer>
	</div>
</div>
