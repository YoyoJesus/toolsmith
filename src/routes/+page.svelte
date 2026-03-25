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
			class="aero-panel sticky top-3 z-20 flex items-center justify-between gap-3 rounded-2xl border border-cyan-300/20 bg-slate-900/75 px-4 py-3 backdrop-blur-xl"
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
				<a class="frutiger-button frutiger-button--compact" href="#tools">
					<span class="inner">
						<span class="top-white" aria-hidden="true"></span>
						<span class="text">Open Hub</span>
					</span>
				</a>
			</nav>
		</header>

		<section class="mt-4 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
			<div class="aero-panel relative rounded-3xl border border-cyan-300/20 bg-slate-900/80 p-6 backdrop-blur-xl">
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
					<a class="frutiger-button" href="#tools">
						<span class="inner">
							<span class="top-white" aria-hidden="true"></span>
							<span class="text">Open tools</span>
						</span>
					</a>
					<a class="frutiger-button frutiger-button--soft" href="#roadmap">
						<span class="inner">
							<span class="top-white" aria-hidden="true"></span>
							<span class="text">Roadmap</span>
						</span>
					</a>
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
		</section>

		<section
			class="aero-panel mt-4 rounded-3xl border border-cyan-300/20 bg-slate-900/80 p-2 backdrop-blur-xl"
			id="tools"
			aria-label="Tool subdomains"
		>
			<article
				class="aero-item grid items-center gap-3 rounded-2xl border border-slate-700/60 bg-slate-900/55 px-5 py-4 transition hover:-translate-y-0.5 hover:bg-slate-800/75 md:grid-cols-[1fr_auto_auto]"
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
				<a class="frutiger-button frutiger-button--sm" href="https://email.barknote.top" rel="noreferrer" target="_blank">
					<span class="inner">
						<span class="top-white" aria-hidden="true"></span>
						<span class="text">Launch</span>
					</span>
				</a>
			</article>

			<article
				class="aero-item mt-2 grid items-center gap-3 rounded-2xl border border-slate-700/60 bg-slate-900/55 px-5 py-4 transition hover:-translate-y-0.5 hover:bg-slate-800/75 md:grid-cols-[1fr_auto_auto]"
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
				<a class="frutiger-button frutiger-button--sm" href="https://rg.barknote.top" rel="noreferrer" target="_blank">
					<span class="inner">
						<span class="top-white" aria-hidden="true"></span>
						<span class="text">Launch</span>
					</span>
				</a>
			</article>

			<article
				class="aero-item mt-2 grid items-center gap-3 rounded-2xl border border-slate-700/60 bg-slate-900/55 px-5 py-4 transition hover:-translate-y-0.5 hover:bg-slate-800/75 md:grid-cols-[1fr_auto_auto]"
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
				<a class="frutiger-button frutiger-button--sm" href="https://game.barknote.top" rel="noreferrer" target="_blank">
					<span class="inner">
						<span class="top-white" aria-hidden="true"></span>
						<span class="text">Launch</span>
					</span>
				</a>
			</article>

		</section>

		<section
			class="aero-panel relative mt-4 rounded-3xl border border-cyan-300/20 bg-slate-900/80 p-6 backdrop-blur-xl"
			id="roadmap"
		>
			<div
				class="pointer-events-none absolute inset-0 rounded-3xl"
				style="background: linear-gradient(170deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02) 30%, transparent 58%);"
			></div>
			<h3 class="text-lg font-semibold tracking-tight">What is coming next</h3>
			<div class="mt-4 grid gap-3 md:grid-cols-3">
				<article class="aero-item rounded-2xl border border-slate-700/60 bg-slate-900/55 p-4">
					<h4 class="font-semibold">Creator-focused launches</h4>
					<p class="mt-2 text-sm text-slate-300">
						More professional profile and portfolio tools are planned under new subdomains.
					</p>
				</article>
				<article class="aero-item rounded-2xl border border-slate-700/60 bg-slate-900/55 p-4">
					<h4 class="font-semibold">Unified output style</h4>
					<p class="mt-2 text-sm text-slate-300">
						Consistent visual language across tools while preserving each tool's specialized workflow.
					</p>
				</article>
				<article class="aero-item rounded-2xl border border-slate-700/60 bg-slate-900/55 p-4">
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

<style>
	.aero-panel {
		position: relative;
		overflow: hidden;
	}

	.aero-panel::before {
		content: '';
		position: absolute;
		inset: 0;
		pointer-events: none;
		background: linear-gradient(165deg, rgb(255 255 255 / 0.14), rgb(255 255 255 / 0.02) 34%, transparent 58%);
	}

	.aero-item {
		position: relative;
		overflow: hidden;
	}

	.aero-item::before {
		content: '';
		position: absolute;
		inset: 0;
		pointer-events: none;
		background: linear-gradient(160deg, rgb(255 255 255 / 0.08), transparent 48%);
		opacity: 0.7;
	}

	.frutiger-button {
		position: relative;
		display: inline-block;
		width: fit-content;
		padding: 2px;
		border-radius: 0.7rem;
		text-decoration: none;
		text-shadow: 1px 1px rgb(0 0 0 / 0.65);
		background: linear-gradient(180deg, rgb(0 108 170), rgb(0 195 255));
		box-shadow: 0 4px 10px rgb(0 0 0 / 0.45), 0 0 20px rgb(0 194 255 / 0.18);
		transition: transform 180ms ease, box-shadow 180ms ease;
	}

	.frutiger-button:hover {
		box-shadow: 0 8px 14px rgb(0 0 0 / 0.5), 0 0 24px rgb(0 194 255 / 0.28);
		transform: translateY(-1px);
	}

	.frutiger-button:active {
		box-shadow: 0 1px 6px rgb(0 0 0 / 0.55);
		transform: translateY(1px);
	}

	.frutiger-button .inner {
		position: relative;
		display: block;
		overflow: hidden;
		border-radius: 0.58rem;
		padding: 0.72rem 1.22rem;
		background:
			radial-gradient(circle at 50% 100%, rgb(48 248 248 / 0.8) 10%, rgb(48 248 248 / 0) 56%),
			linear-gradient(180deg, rgb(0 82 106), rgb(0 157 205));
	}

	.frutiger-button .inner::before {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(-65deg, transparent 40%, rgb(255 255 255 / 0.46) 50%, transparent 70%);
		background-size: 200% 100%;
		background-repeat: no-repeat;
		animation: thing 3s ease infinite;
	}

	.frutiger-button .top-white {
		position: absolute;
		inset: 0 -8em;
		border-radius: inherit;
		background: radial-gradient(circle at 50% -270%, rgb(255 255 255) 45%, rgb(255 255 255 / 0.38) 60%, transparent 60%);
	}

	.frutiger-button .inner::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: inherit;
		box-shadow: inset 0 2px 8px -2px transparent;
		transition: box-shadow 180ms ease;
	}

	.frutiger-button:active .inner::after {
		box-shadow: inset 0 2px 8px -2px rgb(0 0 0 / 0.65);
	}

	.frutiger-button .text {
		position: relative;
		z-index: 1;
		font-weight: 600;
		font-size: 0.95rem;
		color: rgb(255 255 255);
	}

	.frutiger-button--soft {
		background: linear-gradient(180deg, rgb(70 78 104), rgb(51 60 83));
	}

	.frutiger-button--soft .inner {
		background:
			radial-gradient(circle at 50% 100%, rgb(148 163 184 / 0.35) 10%, transparent 56%),
			linear-gradient(180deg, rgb(52 64 90), rgb(38 47 67));
	}

	.frutiger-button--compact {
		border-radius: 999px;
	}

	.frutiger-button--compact .inner {
		border-radius: 999px;
		padding: 0.38rem 0.85rem;
	}

	.frutiger-button--sm {
		justify-self: end;
	}

	.frutiger-button--sm .inner {
		padding: 0.5rem 0.95rem;
	}

	.frutiger-button--sm .text,
	.frutiger-button--compact .text {
		font-size: 0.85rem;
	}

	@keyframes thing {
		0% {
			background-position: 130%;
			opacity: 1;
		}

		to {
			background-position: -166%;
			opacity: 0;
		}
	}

	@media (max-width: 768px) {
		.frutiger-button--sm {
			position: relative;
			justify-self: start;
		}
	}
</style>
