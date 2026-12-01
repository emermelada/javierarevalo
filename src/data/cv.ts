/**
 * CV content: the single source of truth for everything that is *not* a
 * project case study (those live in src/content/work/*.md).
 *
 * Two pages read from here: the home page (src/pages/index.astro) and the
 * printable CV (src/pages/cv.astro). They lay the same facts out very
 * differently, which is exactly why the facts stopped living in the markup.
 *
 * Editing rule: change it here, both pages follow. After touching anything
 * that appears on the CV, regenerate the PDF (scripts/make-pdf.sh).
 */

/** A stack chip. `key` renders it in the accent colour (one or two per entry). */
export interface Tag {
	label: string;
	key?: boolean;
}

export interface Entry {
	/** Date range, already formatted for display. */
	when: string;
	role: string;
	org: string;
	points?: string[];
	tags?: Tag[];
}

export interface Cert {
	name: string;
	issuer: string;
	/** Public verification link, when the credential has one. */
	url?: string;
}

export const profile = {
	name: 'Javier Arévalo',
	role: 'Software Developer · CS Student at SDU',
	location: 'Vejle, Denmark',
	email: 'javier.arevalo.11111@gmail.com',
	/** Danish number. `phoneHref` is the tel: form, without spaces. */
	phone: '+45 50 30 44 79',
	phoneHref: '+4550304479',
	linkedin: 'https://www.linkedin.com/in/javier-arevalo-hernandez',
	linkedinLabel: 'in/javier-arevalo-hernandez',
	github: 'https://github.com/emermelada',
	githubLabel: 'github.com/emermelada',
	site: 'https://cv.javierarevalo.dev',
	siteLabel: 'cv.javierarevalo.dev',
};

/**
 * Hero pitch, one sentence per item. The first sentence is rendered in the
 * accent colour on the home page, so keep it short and self-contained.
 */
export const pitch = [
	'Developer based in Vejle, Denmark.',
	'C# and Azure at Axazure: Dynamics 365 plugins, APIs and automated workloads.',
	'Kotlin and Android before that.',
	'Now studying Computer Science at SDU.',
];

/** About paragraph (home) and profile summary (PDF). */
export const about =
	'I have done two internships: Android development in Kotlin at Skiller Academy, ' +
	'then C# and Azure at Axazure, writing plugins for Dynamics 365 and automating ' +
	'client workloads. Outside work I build in Python, mostly at hackathons and on ' +
	'hardware; one of those builds took 3rd at Junction 2026. In September 2026 I ' +
	'moved to Denmark, where I am ' +
	'now studying Computer Science at SDU, and I am looking for work alongside the ' +
	'degree, part-time or as an intern.';

export const experience: Entry[] = [
	{
		when: 'Mar–May 2026',
		role: 'Cloud Developer, Internship',
		org: 'Axazure S.L. · Madrid',
		points: [
			'Wrote plugins and APIs in C# for Dynamics 365, deployed to client environments.',
			'Automated recurring Azure workloads that until then were run by hand.',
			'Built Customer Insights integrations for live client projects.',
		],
		tags: [
			{ label: 'C#', key: true },
			{ label: 'Microsoft Azure', key: true },
			{ label: 'Dynamics 365' },
			{ label: 'Customer Insights' },
			{ label: 'Automation' },
		],
	},
	{
		when: 'Mar–Jun 2025',
		role: 'Software Developer, Internship',
		org: 'Skiller Academy S.L. · Madrid',
		points: [
			'Built features for a native Android app in Kotlin.',
			'Integrated third-party SDKs and shipped them with a small product team.',
		],
		tags: [{ label: 'Kotlin', key: true }, { label: 'Android SDK' }],
	},
];

export const education: Entry[] = [
	{
		when: 'Since Sep 2026',
		role: 'BSc in Computer Science',
		org: 'University of Southern Denmark (SDU) · Vejle',
	},
	{
		when: '2023–2025',
		role: 'Higher Degree in Multi-platform Application Development',
		org: 'U-tad · Madrid',
	},
];

export const certs: Cert[] = [
	{
		name: 'Azure Fundamentals (AZ-900)',
		issuer: 'Microsoft · 2026',
		url: 'https://learn.microsoft.com/api/credentials/share/es-es/JavierArvaloHernndez-6412/EE44B11A8EEC4AF4?sharingId=2CD221F199B6E73C',
	},
	{ name: 'Python Essentials 1', issuer: 'Cisco · 2025' },
	{ name: 'Python for Data Science & AI', issuer: 'IBM · Coursera · 2025' },
];

export const skills = [
	{
		title: 'Cloud & Microsoft',
		items: 'Microsoft Azure, Dynamics 365, Customer Insights, GitHub Actions, Cloudflare',
	},
	{ title: 'Programming', items: 'Python, Kotlin, Java, SQL / MySQL, Swift, C#' },
	{ title: 'Mobile & Embedded', items: 'Android SDK, iOS / Swift, Arduino, ESP32, Raspberry Pi' },
	{ title: 'AI & ML', items: 'PyTorch, YOLO11, TensorFlow Lite' },
	/* Personal, not professional: its own group so it never reads as a claim of
	   work experience with Linux. */
	{ title: 'Linux', items: 'CachyOS daily; Debian, Mint, Arch, Raspberry Pi OS' },
];

/** Spoken languages. Only the PDF has a dedicated block for them. */
export const spokenLanguages = [
	{ name: 'Spanish', level: 'Native' },
	{ name: 'English', level: 'C1' },
];

/**
 * Featured result. The home page gives it the dark band under the hero, with
 * the first screenshot of the case whose slug is `case`; that case is then
 * left out of the Projects list so it is not shown twice.
 */
export const award = {
	title: 'Two podiums at Junction 2026',
	text:
		'3rd in the Arduino challenge with SuoKuulo, an edge AI station that listens ' +
		'to restored peatlands. Our team also took 2nd in AfterQuery, at one of ' +
		'Europe\'s biggest hackathons.',
	case: 'junction-2026',
	links: [
		{ label: 'Watch the video', url: '/work/junction-2026/#video' },
		{ label: 'Repository', url: 'https://github.com/emermelada/suokuulo' },
	],
};

/** Competition results, newest first. The PDF lists them under Competitions. */
export const competitions = [
	{
		event: 'Junction',
		when: 'Nov 2026',
		line: '3rd in the Arduino challenge with SuoKuulo. Team Elysa\'s Secret also 2nd in AfterQuery.',
	},
	{
		event: 'HyperBloom',
		when: 'Oct 2026',
		line: '1st of 738 participants, UI/UX and Web Design. Make-a-Ring, with Franciszek Kossut.',
	},
];
