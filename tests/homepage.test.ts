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
	expect(documents).toContain('Document tools overview');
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
	expect(body.indexOf('New: Meet JobSmith')).toBeLessThan(body.indexOf('Document tools overview'));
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
