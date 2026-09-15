import CreditCard from '@lucide/svelte/icons/credit-card';
import FileText from '@lucide/svelte/icons/file-text';
import Mail from '@lucide/svelte/icons/mail';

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
		output: 'Print PDF',
		repository: 'https://github.com/YoyoJesus/CardSmith'
	}
];
