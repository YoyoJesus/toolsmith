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
		description: 'Turn your experience into a clean resume.',
		href: 'https://resume.toolsmith.online',
		action: 'Build resume',
		output: 'PDF',
		repository: 'https://github.com/YoyoJesus/ResumeSmith'
	},
	{
		name: 'Email signature',
		description: 'Make a signature to paste into your email.',
		href: 'https://email.toolsmith.online',
		action: 'Create signature',
		output: 'HTML',
		repository: 'https://github.com/YoyoJesus/EmailSmith'
	},
	{
		name: 'Business cards',
		description: 'Design a print-ready card.',
		href: 'https://card.toolsmith.online',
		action: 'Design card',
		output: 'PDF',
		repository: 'https://github.com/YoyoJesus/CardSmith'
	},
	{
		name: 'Event certificates',
		description: 'Make one, or a batch from a CSV.',
		href: 'https://cert.toolsmith.online',
		action: 'Make certificates',
		output: 'PDF',
		repository: 'https://github.com/YoyoJesus/CertSmith'
	},
	{
		name: 'Project reports',
		description: 'Turn your notes into a typeset report.',
		href: 'https://project.toolsmith.online',
		action: 'Write report',
		output: 'PDF',
		repository: 'https://github.com/YoyoJesus/ProjectSmith'
	}
];

export const jobTracker: Tool = {
	name: 'Job tracker',
	description:
		'Keep track of the jobs you want, what you sent, and what is due next. Everything stays in your browser.',
	href: 'https://jobs.toolsmith.online',
	action: 'Track jobs',
	output: 'CSV'
};

export const dependencyDomino: Tool = {
	name: 'Dependency Domino',
	href: 'https://dependency.toolsmith.online/',
	action: 'Explore dependencies',
	description: 'See how a compromised package could affect your project.',
	illustration: dependencies
};

export const upcoming = [
	{
		name: 'Event badges',
		description: 'Create simple badges for your event with a unified design and layout.',
		output: 'PDF'
	}
];
