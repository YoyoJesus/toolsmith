import { parse } from 'postcss';
import { createRawSnippet } from 'svelte';
import { render } from 'svelte/server';
import { expect, it, vi } from 'vitest';
import Layout from '../src/routes/+layout.svelte';
import Homepage from '../src/routes/+page.svelte';

it('gives mobile header links a 44px minimum tap height with vertically centered text', async () => {
	const { readFileSync } = await vi.importActual<{ readFileSync(path: string, encoding: 'utf8'): string }>('node:fs');
	const declarations: Record<string, string> = {};
	parse(readFileSync('src/app.css', 'utf8')).walkAtRules('media', (media) => {
		if (media.params !== '(max-width: 850px)') return;
		media.walkRules('header nav a', (rule) => {
			rule.walkDecls((decl) => {
				declarations[decl.prop] = decl.value;
			});
		});
	});
	expect(declarations).toMatchObject({ display: 'flex', 'align-items': 'center', 'min-height': '44px' });
});

it('links to each live tool and keeps planned tools out of the launch links', () => {
	const { body } = render(Homepage);
	const [live, roadmap] = body.split('id="roadmap"');
	for (const domain of ['resume', 'email', 'card', 'cert', 'project', 'jobs']) {
		expect(live).toContain(`href="https://${domain}.toolsmith.online"`);
	}
	expect(roadmap).toContain('Event badges');
	expect(roadmap).toContain('Agendas');
	expect(roadmap).not.toContain('Event certificates');
	expect(roadmap).not.toContain('Project reports');
	expect(roadmap).not.toContain('href=');
});

it('groups Dependency Domino separately from the document walkthrough', () => {
	const { body } = render(Homepage);
	const [documents, developer] = body.split('Developer tools');
	expect(documents).toContain('Toolsmith overview');
	expect(documents).not.toContain('dependency.toolsmith.online');
	expect(developer).toContain('href="https://dependency.toolsmith.online/"');
	expect(developer).toContain('Explore dependencies');
});

it('gives the job tracker its own section', () => {
	const { body } = render(Homepage);
	const [documents, rest] = body.split('Job search');
	const [jobs] = rest.split('Developer tools');
	expect(documents).not.toContain('jobs.toolsmith.online');
	expect(jobs).toContain('href="https://jobs.toolsmith.online"');
});

it('serves the smaller hero image to phones', () => {
	const { body } = render(Homepage);
	expect(body).toMatch(
		/<picture><source media="\(max-width: 600px\)" srcset="\/forge-small\.webp"\/?>\s*<img[^>]+src="\/forge\.webp"/
	);
});

it('provides captions without preloading the walkthrough on page load', () => {
	const { body } = render(Homepage);
	expect(body).toMatch(/<video[^>]+preload="none"/);
	expect(body).toMatch(/<track[^>]+kind="captions"[^>]+toolsmith-overview\.vtt/);
});

it('offers the JobSmith launch video beside the overview, with its files in place', async () => {
	const { existsSync } = await vi.importActual<{ existsSync(path: string): boolean }>('node:fs');
	const { body } = render(Homepage);
	expect(body.indexOf('New: Meet JobSmith')).toBeGreaterThan(-1);
	expect(body.indexOf('New: Meet JobSmith')).toBeLessThan(body.indexOf('Toolsmith overview'));
	for (const type of ['mp4', 'vtt', 'jpg']) expect(existsSync(`static/video/jobsmith-launch.${type}`)).toBe(true);
});

it('gives each GitHub icon link a tool-specific accessible name', () => {
	const { body } = render(Homepage);
	for (const [name, repo] of [
		['Resume builder', 'ResumeSmith'],
		['Email signature', 'EmailSmith'],
		['Business cards', 'CardSmith'],
		['Event certificates', 'CertSmith'],
		['Project reports', 'ProjectSmith'],
		['Job tracker', 'JobSmith']
	]) {
		const link = body.split(`href="https://github.com/YoyoJesus/${repo}"`)[1]?.split('</a>')[0];
		expect(link).toContain(`aria-label="Source code for ${name} on GitHub"`);
		expect(link).toContain('<svg');
	}
});

it('links to SmithUI from the footer only', () => {
	const href = 'href="https://github.com/YoyoJesus/SmithUI"';
	const children = createRawSnippet(() => ({ render: () => '<main></main>' }));
	const footer = render(Layout, { props: { children } }).body.split('<footer')[1];
	expect(footer).toContain(href);
	expect(render(Homepage).body).not.toContain(href);
});

it('describes the site in the title, heading and canonical link', () => {
	const { head, body } = render(Homepage);
	expect(head).toContain('<title>Toolsmith: free document, job search, and developer tools</title>');
	expect(head).toContain('<link rel="canonical" href="https://www.toolsmith.online/"/>');
	const headings = [...body.matchAll(/<h1[^>]*>(.*?)<\/h1>/gs)].map(([, text]) =>
		text
			.replace(/<[^>]+>/g, '')
			.replace(/\s+/g, ' ')
			.trim()
	);
	expect(headings).toEqual(['Toolsmith Free document, job search, and developer tools']);
});

it('has a complete social preview with a 1200x630 image', async () => {
	const { readFileSync } = await vi.importActual<{ readFileSync(path: string): Uint8Array }>('node:fs');
	const { head } = render(Homepage);
	const meta = Object.fromEntries(
		[...head.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)"/g)].map(([, key, value]) => [key, value])
	);
	expect(meta).toMatchObject({
		'og:type': 'website',
		'og:url': 'https://www.toolsmith.online/',
		'og:title': 'Toolsmith: free document, job search, and developer tools',
		'og:description': meta.description,
		'og:image': 'https://www.toolsmith.online/og.jpg',
		'twitter:card': 'summary_large_image',
		'twitter:image': 'https://www.toolsmith.online/og.jpg'
	});
	const jpeg = readFileSync('static/og.jpg');
	const frame = jpeg.findIndex((byte, i) => byte === 0xff && (jpeg[i + 1] === 0xc0 || jpeg[i + 1] === 0xc2));
	const size = [jpeg[frame + 7] * 256 + jpeg[frame + 8], jpeg[frame + 5] * 256 + jpeg[frame + 6]];
	expect(size).toEqual([Number(meta['og:image:width']), Number(meta['og:image:height'])]);
	expect(size).toEqual([1200, 630]);
});

it('publishes WebSite structured data that matches the page', () => {
	const { head } = render(Homepage);
	const json = head.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1] ?? '';
	const data = JSON.parse(json);
	expect(data).toMatchObject({ '@type': 'WebSite', name: 'Toolsmith', url: 'https://www.toolsmith.online/' });
	expect(head).toContain(`<meta name="description" content="${data.description}"/>`);
});

it('lists only the homepage in the sitemap and points robots.txt at it', async () => {
	const { readFileSync } = await vi.importActual<{ readFileSync(path: string, encoding: 'utf8'): string }>('node:fs');
	const urls = [...readFileSync('static/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
	expect(urls).toEqual(['https://www.toolsmith.online/']);
	expect(readFileSync('static/robots.txt', 'utf8')).toContain('Sitemap: https://www.toolsmith.online/sitemap.xml');
});
