<svelte:head>
	<title>Toolsmith</title>
	<meta
		name="description"
		content="Toolsmith is a suite of Typst-powered tools for professional documents: resumes, email signatures, business cards, and more."
	/>
</svelte:head>

<div class="app-page">
	<main class="px-4 py-8">
	<div class="mx-auto w-full max-w-5xl space-y-4">

		<section class="card">
			<div class="card-header">
				<span class="card-title">Toolsmith Hub</span>
			</div>
			<div class="card-body">
				<header class="mb-4">
					<h1 class="text-2xl font-bold">Professional document tools, powered by Typst.</h1>
				</header>
				<p class="text-sm leading-relaxed">
					Toolsmith is a suite of tools for building professional documents: resumes, email
					signatures, business cards, and more. Each tool is built on Typst and outputs in
					whatever format makes the most sense for that document.
				</p>
				<div class="hub-tags mt-4">
					<span>Typst-powered</span>
					<span>3 live tools</span>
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
							<p class="hub-subdomain mt-2">email.toolsmith.online</p>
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
							<h2 class="text-lg font-bold">Resume Builder</h2>
							<p class="mt-1 text-sm">A typst-based resume builder that generates pdf output.</p>
							<p class="hub-subdomain mt-2">resume.toolsmith.online</p>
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
							<h2 class="text-lg font-bold">Business Card Generator</h2>
							<p class="mt-1 text-sm">A typst-based business card generator that outputs print-ready pdfs.</p>
							<p class="hub-subdomain mt-2">card.toolsmith.online</p>
						</div>
						<button
							type="button"
							class="btn"
							onclick={() => window.open('https://card.toolsmith.online', '_blank', 'noopener,noreferrer')}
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
				<p class="mb-4 text-sm">Every tool follows the same pattern: a focused form, a Typst template under the hood, and output in the format that makes sense for that document. The list of planned tools is long.</p>
				<div class="grid gap-2 md:grid-cols-3">
					<article class="hub-panel">
						<h3 class="font-bold">Professional docs</h3>
						<p class="mt-2 text-sm">Cover letters, academic CVs, reference sheets, speaker bios, business letters, invoices, and more.</p>
					</article>
					<article class="hub-panel">
						<h3 class="font-bold">Events and organizations</h3>
						<p class="mt-2 text-sm">Event badges, certificates, posters, and agendas. Useful for hackathons, clubs, and workshops.</p>
					</article>
					<article class="hub-panel">
						<h3 class="font-bold">Academic and technical</h3>
						<p class="mt-2 text-sm">Homework templates, lab reports, lecture notes, and CTF writeups. LaTeX quality without the LaTeX friction.</p>
					</article>
				</div>
			</div>
		</section>

	</div>
	</main>

	<footer class="site-footer">
		<span>{new Date().getFullYear()} · Toolsmith</span>
	</footer>
</div>
