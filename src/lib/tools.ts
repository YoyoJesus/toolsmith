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
	},
	{
		name: 'Event certificates',
		description: 'Make participation, winner, or completion certificates, one at a time or from a CSV.',
		href: 'https://cert.toolsmith.online',
		action: 'Make certificates',
		output: 'PDF',
		repository: 'https://github.com/YoyoJesus/CertSmith'
	},
	{
		name: 'Project reports',
		description: 'Turn your project notes into a typeset final, progress, or student report.',
		href: 'https://project.toolsmith.online',
		action: 'Write report',
		output: 'PDF',
		repository: 'https://github.com/YoyoJesus/ProjectSmith'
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
	{
		name: 'Event badges',
		description: 'Create simple badges for your event with a unified design and layout.',
		output: 'PDF'
	}
];
