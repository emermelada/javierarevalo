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
	role: 'Software Developer · Heading into Cloud',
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
	'then cloud consultancy at Axazure, writing C# for Dynamics 365 and automating ' +
	'Azure workloads. The second one is the one that stuck. I would rather work on ' +
	'what a product runs on than on the product itself, which is also how Linux ' +
	'ended up as my daily driver. In September 2026 I moved to Denmark, where I am ' +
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
	{ name: 'Python Essentials 1', issuer: 'Cisco' },
	{ name: 'Python for Data Science & AI', issuer: 'IBM · Coursera' },
];

export const skills = [
	{
		title: 'Cloud & Microsoft',
		items: 'Microsoft Azure, Dynamics 365, Customer Insights, GitHub Actions, Cloudflare',
	},
	{ title: 'Programming', items: 'Kotlin, Java, SQL / MySQL, Python, Swift, C#' },
	{ title: 'Mobile & Embedded', items: 'Android SDK, iOS / Swift, ESP32' },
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
		'Junction is one of the biggest hackathons in Europe: 1,800+ participants ' +
		'selected from 4,700 applicants. Our team, Elysa\'s Secret, split into four ' +
		'projects, one challenge each, and two reached the podium: 2nd in the ' +
		'AfterQuery challenge, and 3rd in the Arduino challenge with mine, SuoKuulo, ' +
		'an edge AI station on the Arduino UNO Q that listens to a restored peatland ' +
		'and scores whether it is recovering.',
	case: 'junction-2026',
	links: [
		{ label: 'Watch the demo', url: 'https://youtu.be/q85BXkgT-C0' },
		{ label: 'Repository', url: 'https://github.com/emermelada/suokuulo' },
	],
};

/** Competition results, newest first. The PDF lists them under Competitions. */
export const competitions = [
	{
		event: 'Junction 2026',
		when: 'Nov 2026',
		line: '3rd in the Arduino challenge with SuoKuulo. Team Elysa\'s Secret also 2nd in AfterQuery.',
	},
	{
		event: 'HyperBloom October 2026',
		when: 'Oct 2026',
		line: '1st of 738 participants, UI/UX and Web Design. Make-a-Ring, with Franciszek Kossut.',
	},
];
