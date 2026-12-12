import { render } from 'svelte/server';
import { expect, it } from 'vitest';
import Homepage from '../src/routes/+page.svelte';

it('links to each live tool and keeps planned tools out of the launch links', () => {
	const { body } = render(Homepage);
	const [live, roadmap] = body.split('id="roadmap"');
	for (const domain of ['resume', 'email', 'card']) {
		expect(live).toContain(`href="https://${domain}.toolsmith.online"`);
	}
	expect(roadmap).toContain('Project reports');
	expect(roadmap).toContain('Agendas');
	expect(roadmap).not.toContain('href=');
});

it('provides captions without preloading the walkthrough on page load', () => {
	const { body } = render(Homepage);
	expect(body).toMatch(/<video[^>]+preload="none"/);
	expect(body).toMatch(/<track[^>]+kind="captions"[^>]+toolsmith-overview\.vtt/);
});
