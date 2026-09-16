import CreditCard from '@lucide/svelte/icons/credit-card';
import FileText from '@lucide/svelte/icons/file-text';
import Mail from '@lucide/svelte/icons/mail';
import NotebookText from '@lucide/svelte/icons/notebook-text';
import Trophy from '@lucide/svelte/icons/trophy';
import IdCardLanyard from '@lucide/svelte/icons/id-card-lanyard';

export const tools = [
	{
		name: 'Resume builder',
		description: 'Enter your experience once and export a clean, typeset resume.',
		domain: 'resume.toolsmith.online',
		href: 'https://resume.toolsmith.online',
		icon: FileText,
		output: 'PDF',
		repository: 'https://github.com/YoyoJesus/ResumeSmith'
	},
	{
		name: 'Email signature',
		description: 'Build a consistent signature and paste it straight into your mail client.',
		domain: 'email.toolsmith.online',
		href: 'https://email.toolsmith.online',
		icon: Mail,
		output: 'HTML',
		repository: 'https://github.com/YoyoJesus/EmailSmith'
	},
	{
		name: 'Business cards',
		description: 'Make a print-ready card with bleed and dimensions handled for you.',
		domain: 'card.toolsmith.online',
		href: 'https://card.toolsmith.online',
		icon: CreditCard,
		output: 'PDF',
		repository: 'https://github.com/YoyoJesus/CardSmith'
	},
	{
		name: 'Project Reports',
		description: 'Make a print-ready project write-up/report in seconds.',
		domain: 'COMMING SOON',
		href: 'https://project.toolsmith.online',
		icon: NotebookText,
		output: 'PDF',
	},
	{
		name: 'Event Certificates',
		description: 'Design certificate for your event with a unified layout.',
		domain: 'COMMING SOON',
		href: 'https://certs.toolsmith.online',
		icon: Trophy,
		output: 'PDF / HTML',
	},
	{
		name: 'Event Badges',
		description: 'Create simple badges for your event with a unified design and layout.',
		domain: 'COMMING SOON',
		href: 'https://badges.toolsmith.online',
		icon: IdCardLanyard,
		output: 'PDF',
	},
];
