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
		description: 'Turn your experience into a clean resume or academic CV, with a live preview.',
		href: 'https://resume.toolsmith.online',
		action: 'Build a resume',
		output: 'PDF',
		repository: 'https://github.com/YoyoJesus/ResumeSmith'
	},
	{
		name: 'Email signature',
		description: 'Design a signature to paste into Gmail, Outlook, Apple Mail, or Thunderbird.',
		href: 'https://email.toolsmith.online',
		action: 'Make an email signature',
		output: 'HTML',
		repository: 'https://github.com/YoyoJesus/EmailSmith'
	},
	{
		name: 'Business cards',
		description: 'Design a print-ready card in US, European, or square size.',
		href: 'https://card.toolsmith.online',
		action: 'Design a business card',
		output: 'PDF',
		repository: 'https://github.com/YoyoJesus/CardSmith'
	},
	{
		name: 'Event certificates',
		description: 'Make participation, winner, and completion certificates, one at a time or in a batch from a CSV.',
		href: 'https://cert.toolsmith.online',
		action: 'Make event certificates',
		output: 'PDF',
		repository: 'https://github.com/YoyoJesus/CertSmith'
	},
	{
		name: 'Project reports',
		description: 'Turn your notes into a typeset final, progress, or student project report.',
		href: 'https://project.toolsmith.online',
		action: 'Write a project report',
		output: 'PDF',
		repository: 'https://github.com/YoyoJesus/ProjectSmith'
	}
];

export const jobTracker: Tool = {
	name: 'Job tracker',
	description: 'Track applications, deadlines, and which resume you sent. Your data stays in your browser.',
	href: 'https://jobs.toolsmith.online',
	action: 'Track job applications',
	output: 'CSV',
	repository: 'https://github.com/YoyoJesus/JobSmith'
};

export const dependencyDomino: Tool = {
	name: 'Dependency Domino',
	href: 'https://dependency.toolsmith.online/',
	action: 'Explore dependencies',
	description:
		'Turn an npm, pnpm, Yarn, or Bun lockfile into a graph and see how a compromised package could affect your project.',
	illustration: dependencies
};

export const upcoming = [
	{
		name: 'Event badges',
		description: 'Create simple badges for your event with a unified design and layout.',
		output: 'PDF'
	}
];
