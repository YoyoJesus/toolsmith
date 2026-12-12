import dependencies from './assets/dependencies.svg';

export type Tool = {
	name: string;
	href: string;
	action: string;
	description: string;
	output?: string;
	repository?: string;
	illustration?: string;
};

export const documentTools: Tool[] = [
	{
		name: 'Resume builder',
		description: 'Enter your experience once and export a clean, typeset resume.',
		href: 'https://resume.toolsmith.online',
		action: 'Build resume',
		output: 'PDF',
		repository: 'https://github.com/YoyoJesus/ResumeSmith'
	},
	{
		name: 'Email signature',
		description: 'Build a consistent signature and paste it straight into your mail client.',
		href: 'https://email.toolsmith.online',
		action: 'Create signature',
		output: 'HTML',
		repository: 'https://github.com/YoyoJesus/EmailSmith'
	},
	{
		name: 'Business cards',
		description: 'Make a print-ready card with bleed and dimensions handled for you.',
		href: 'https://card.toolsmith.online',
		action: 'Design card',
		output: 'PDF',
		repository: 'https://github.com/YoyoJesus/CardSmith'
	}
];

export const dependencyDomino: Tool = {
	name: 'Dependency Domino',
	href: 'https://dependency.toolsmith.online/',
	action: 'Explore dependencies',
	description:
		'Map your dependencies, check for known advisories, and see how a compromised package could affect your project.',
	illustration: dependencies
};

export const upcoming = [
	{ name: 'Project reports', description: 'Make a print-ready project write-up/report in seconds.', output: 'PDF' },
	{
		name: 'Event certificates',
		description: 'Design certificates for your event with a consistent layout.',
		output: 'PDF / HTML'
	},
	{
		name: 'Event badges',
		description: 'Create simple badges for your event with a unified design and layout.',
		output: 'PDF'
	}
];
