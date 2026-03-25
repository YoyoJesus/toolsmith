<script lang="ts">
	import { onMount } from 'svelte';

	type WindowId = 'hub' | 'tools' | 'roadmap';

	type WindowState = {
		title: string;
		minimized: boolean;
		maximized: boolean;
		closed: boolean;
	};

	const windowOrder: WindowId[] = ['hub', 'tools', 'roadmap'];

	let hubWindowEl: HTMLElement | null = null;
	let toolsWindowEl: HTMLElement | null = null;
	let roadmapWindowEl: HTMLElement | null = null;

	let activeWindow = $state<WindowId>('hub');
	let windows = $state<Record<WindowId, WindowState>>({
		hub: { title: 'Barknote Hub', minimized: false, maximized: false, closed: false },
		tools: { title: 'Tool Subdomains', minimized: false, maximized: false, closed: false },
		roadmap: { title: 'What Is Coming Next', minimized: false, maximized: false, closed: false }
	});

	function nextVisibleWindow(): WindowId | null {
		for (const id of windowOrder) {
			const w = windows[id];
			if (!w.closed && !w.minimized) {
				return id;
			}
		}
		return null;
	}

	function activateWindow(id: WindowId) {
		const w = windows[id];
		if (w.closed || w.minimized) return;
		activeWindow = id;
	}

	function minimizeWindow(id: WindowId) {
		windows = {
			...windows,
			[id]: { ...windows[id], minimized: true, maximized: false }
		};

		if (activeWindow === id) {
			const next = nextVisibleWindow();
			if (next) activeWindow = next;
		}
	}

	function toggleMaximizeWindow(id: WindowId) {
		const shouldMaximize = !windows[id].maximized;
		windows = {
			hub: { ...windows.hub, maximized: false },
			tools: { ...windows.tools, maximized: false },
			roadmap: { ...windows.roadmap, maximized: false },
			[id]: {
				...windows[id],
				closed: false,
				minimized: false,
				maximized: shouldMaximize
			}
		};
		activeWindow = id;
	}

	function closeWindow(id: WindowId) {
		windows = {
			...windows,
			[id]: { ...windows[id], closed: true, minimized: false, maximized: false }
		};

		if (activeWindow === id) {
			const next = nextVisibleWindow();
			if (next) activeWindow = next;
		}
	}

	function restoreWindow(id: WindowId) {
		windows = {
			...windows,
			[id]: { ...windows[id], closed: false, minimized: false }
		};
		activeWindow = id;
	}

	function onTaskbarTabClick(id: WindowId) {
		const w = windows[id];
		if (w.closed || w.minimized) {
			restoreWindow(id);
			return;
		}

		if (activeWindow === id) {
			minimizeWindow(id);
			return;
		}

		activateWindow(id);
	}

	onMount(() => {
		const cleanups: Array<() => void> = [];

		const wireFocus = (node: HTMLElement | null, id: WindowId) => {
			if (!node) return;
			const handler = () => activateWindow(id);
			node.addEventListener('mousedown', handler);
			cleanups.push(() => node.removeEventListener('mousedown', handler));
		};

		wireFocus(hubWindowEl, 'hub');
		wireFocus(toolsWindowEl, 'tools');
		wireFocus(roadmapWindowEl, 'roadmap');

		return () => {
			for (const cleanup of cleanups) cleanup();
		};
	});
</script>

<svelte:head>
	<title>Barknote.top</title>
	<meta
		name="description"
		content="Barknote.top is the landing hub for a growing network of connected web tools in active development."
	/>
</svelte:head>

<div class="xp-page win7 home-desktop px-4 pb-10 pt-6" id="home">
	<div class="windows-stack mx-auto w-full max-w-5xl space-y-4">
		<section
			class="window {activeWindow === 'hub' ? 'active' : ''} {windows.hub.maximized ? 'is-maximized' : ''}"
			hidden={windows.hub.closed || windows.hub.minimized}
			bind:this={hubWindowEl}
		>
			<div class="title-bar">
				<div class="title-bar-text">Barknote Hub</div>
				<div class="title-bar-controls">
					<button aria-label="Minimize" onclick={() => minimizeWindow('hub')}></button>
					<button aria-label="Maximize" onclick={() => toggleMaximizeWindow('hub')}></button>
					<button aria-label="Close" onclick={() => closeWindow('hub')}></button>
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

		<section
			class="window {activeWindow === 'tools' ? 'active' : ''} {windows.tools.maximized ? 'is-maximized' : ''}"
			id="tools"
			hidden={windows.tools.closed || windows.tools.minimized}
			bind:this={toolsWindowEl}
		>
			<div class="title-bar">
				<div class="title-bar-text">Tool Subdomains</div>
				<div class="title-bar-controls">
					<button aria-label="Minimize" onclick={() => minimizeWindow('tools')}></button>
					<button aria-label="Maximize" onclick={() => toggleMaximizeWindow('tools')}></button>
					<button aria-label="Close" onclick={() => closeWindow('tools')}></button>
				</div>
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

		<section
			class="window {activeWindow === 'roadmap' ? 'active' : ''} {windows.roadmap.maximized ? 'is-maximized' : ''}"
			id="roadmap"
			hidden={windows.roadmap.closed || windows.roadmap.minimized}
			bind:this={roadmapWindowEl}
		>
			<div class="title-bar">
				<div class="title-bar-text">What Is Coming Next</div>
				<div class="title-bar-controls">
					<button aria-label="Minimize" onclick={() => minimizeWindow('roadmap')}></button>
					<button aria-label="Maximize" onclick={() => toggleMaximizeWindow('roadmap')}></button>
					<button aria-label="Close" onclick={() => closeWindow('roadmap')}></button>
				</div>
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

	</div>

	<div class="taskbar" role="navigation" aria-label="Desktop taskbar">
		<div class="taskbar-inner mx-auto w-full max-w-5xl">
			<span class="taskbar-mark" aria-hidden="true">
				<span></span>
				<span></span>
				<span></span>
				<span></span>
			</span>

			<div class="taskbar-tabs">
				{#each windowOrder as id}
					<button
						type="button"
						class="taskbar-tab {activeWindow === id && !windows[id].minimized && !windows[id].closed ? 'is-active' : ''} {windows[id].closed ? 'is-closed' : ''}"
						onclick={() => onTaskbarTabClick(id)}
					>
						{windows[id].title}
					</button>
				{/each}
			</div>

			<div class="taskbar-brand" aria-label="Barknote taskbar identity">
				<span class="taskbar-meta">{new Date().getFullYear()} - Barknote.top</span>
			</div>
		</div>
	</div>
</div>
