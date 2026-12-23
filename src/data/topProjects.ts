export interface TopProject {
	slug: string;
	name: string;
	drawingNo: string;
	category: string;
	tagline: string;
	metaTitle: string;
	metaDescription: string;
	summary: string;
	details: string[];
	highlights: string[];
	externalUrl: string;
	externalLabel: string;
	secondaryUrl?: string;
	secondaryLabel?: string;
	codeRepository?: string;
	programmingLanguage?: string;
	schemaType: 'WebApplication' | 'SoftwareSourceCode';
	applicationCategory: string;
	operatingSystem?: string;
	offers?: {
		'@type': 'Offer';
		price: string;
		priceCurrency: string;
	};
	keywords: string[];
	image?: {
		src: string;
		width: number;
		height: number;
		alt: string;
	};
}

export const topProjects: TopProject[] = [
	{
		slug: 'kurazetu',
		name: 'KuraZetu',
		drawingNo: 'GN-P01',
		category: 'Civic Tech',
		tagline: 'Citizen-led election results tally and polling station finder for Kenya.',
		metaTitle: 'KuraZetu — Citizen Election Tally | Geoffrey Nyaga',
		metaDescription:
			'KuraZetu by Geoffrey Nyaga lets Kenyans find their polling station, share election results, and compare submissions in an independent citizen-led tally.',
		summary:
			'Share results from your polling station and compare submissions. The open-source project tracks a citizen-led tally, independent of the official count.',
		details: [
			'KuraZetu gives Kenyan voters a direct way to look up their polling station and follow citizen-submitted election results in real time.',
			'By letting multiple observers submit and compare tallies from the same polling station, the platform builds an open, transparent record alongside official announcements.',
		],
		highlights: [
			'Polling station lookup across Kenya',
			'Crowdsourced result submission and comparison',
			'Independent, open-source civic transparency platform',
		],
		externalUrl: 'https://kurazetu.com/',
		externalLabel: 'Visit KuraZetu',
		schemaType: 'WebApplication',
		applicationCategory: 'UtilitiesApplication',
		operatingSystem: 'Web',
		offers: {
			'@type': 'Offer',
			price: '0',
			priceCurrency: 'USD',
		},
		keywords: ['KuraZetu', 'Kura Zetu', 'Kenya election tally', 'polling station search', 'civic tech Kenya'],
		image: {
			src: '/kura-zetu.webp',
			width: 1100,
			height: 669,
			alt: 'KuraZetu home page with a polling station search',
		},
	},
	{
		slug: 'ostrich',
		name: 'Ostrich',
		drawingNo: 'GN-P02',
		category: 'Aerospace Software',
		tagline: 'Open-source conceptual aircraft and drone design, aerodynamics, and performance software.',
		metaTitle: 'Ostrich — Conceptual Aircraft & Drone Design | Geoffrey Nyaga',
		metaDescription:
			'Ostrich is open-source aircraft and drone design software by Geoffrey Nyaga for conceptual sizing, aerodynamics, lifting-line theory, and performance analysis.',
		summary:
			'Open-source aircraft and drone conceptual design software (formerly Kenya-One) for take-off weight estimation, wing sizing, aerodynamics, lifting-line theory, and performance analysis.',
		details: [
			'Ostrich (formerly Kenya-One) began in the Aerospace Department at the Technical University of Kenya to estimate take-off weight, wing area, and conceptual aircraft sizing.',
			'Available on the web and as open-source TypeScript, it brings aerodynamics, lifting-line theory, and performance analysis into modern engineering tooling—covering both general aviation aircraft and drone design.',
		],
		highlights: [
			'Conceptual aircraft and drone sizing, take-off weight & wing area estimation',
			'Aerodynamics and lifting-line theory performance analysis',
			'Live web tool and open-source TypeScript codebase',
		],
		externalUrl: 'https://ostrich.geoffreynyaga.com/',
		externalLabel: 'Launch Ostrich',
		secondaryUrl: 'https://github.com/geoffreynyaga/ostrich',
		secondaryLabel: 'GitHub repository',
		codeRepository: 'https://github.com/geoffreynyaga/ostrich',
		programmingLanguage: 'TypeScript',
		schemaType: 'SoftwareSourceCode',
		applicationCategory: 'EngineeringApplication',
		keywords: [
			'Ostrich',
			'Kenya-One',
			'open-source aircraft design software',
			'conceptual drone design',
			'take-off weight estimation',
			'aerodynamics',
			'lifting-line theory',
			'Geoffrey Nyaga',
		],
	},
	{
		slug: 'adam',
		name: 'ADAM',
		drawingNo: 'GN-P03',
		category: 'AI Productivity',
		tagline: 'Outthink the Overwhelm. A free AI productivity companion built for ADHD, not around it.',
		metaTitle: 'ADAM — Outthink the Overwhelm | Geoffrey Nyaga',
		metaDescription:
			'ADAM by Geoffrey Nyaga is a free AI productivity companion built for ADHD—externalizing executive function across tasks, focus sessions, and daily briefings.',
		summary:
			'A free AI productivity companion built for ADHD, designed to externalize executive function so you can focus on doing instead of holding everything in your head.',
		details: [
			'ADAM ("Outthink the Overwhelm") acts as an external operating system for busy, fast-moving minds juggling multiple roles, projects, and life responsibilities.',
			'Rather than adding another noisy to-do list, it brings daily briefings, priority clarity, focus sessions, and calm multi-context planning into one place—free with no tricks.',
		],
		highlights: [
			'Built specifically for ADHD and executive function support',
			'Daily briefings, focus sessions, and multi-context task clarity',
			'Free web application with documentation at adam.geoffreynyaga.com',
		],
		externalUrl: 'https://adam.geoffreynyaga.com/',
		externalLabel: 'Open ADAM',
		secondaryUrl: 'https://adam.geoffreynyaga.com/docs/',
		secondaryLabel: 'Read docs',
		schemaType: 'WebApplication',
		applicationCategory: 'ProductivityApplication',
		operatingSystem: 'Web',
		offers: {
			'@type': 'Offer',
			price: '0',
			priceCurrency: 'USD',
		},
		keywords: [
			'ADAM',
			'Outthink the Overwhelm',
			'ADHD productivity app',
			'AI productivity companion',
			'executive function tool',
			'Geoffrey Nyaga',
		],
	},
	{
		slug: 'anga-utm',
		name: 'AngaUTM',
		drawingNo: 'GN-P04',
		category: 'Unmanned Aviation',
		tagline: 'Unmanned Traffic Management (UTM) platform for drone flight planning and airspace approval.',
		metaTitle: 'AngaUTM — Drone Traffic Management (UTM) | Geoffrey Nyaga',
		metaDescription:
			'AngaUTM by Geoffrey Nyaga is an open-source Unmanned Traffic Management (UTM) tool for drone pilots to plot flight plans and request airspace approvals.',
		summary:
			'An open-source Unmanned Traffic Management (UTM) tool for drone pilots to plot flight plans, inspect airspace boundaries, and request operational approval.',
		details: [
			'AngaUTM implements LAANC-inspired Unmanned Traffic Management workflows tailored for drone and UAV operations, starting with airspace mapping over Nairobi.',
			'Built with Python, Django, and GeoDjango, the project grew out of drone airspace management research presented at the IATA Air Cargo Innovation Awards in Abu Dhabi.',
		],
		highlights: [
			'Interactive drone flight planning and airspace boundary maps',
			'LAANC-inspired authorization workflow for UAV/UAS/RPAS pilots',
			'Open-source geospatial backend built with Python, Django, and GeoDjango',
		],
		externalUrl: 'https://github.com/geoffreynyaga/ANGA-UTM',
		externalLabel: 'View AngaUTM on GitHub',
		codeRepository: 'https://github.com/geoffreynyaga/ANGA-UTM',
		programmingLanguage: 'Python',
		schemaType: 'SoftwareSourceCode',
		applicationCategory: 'AviationApplication',
		keywords: [
			'AngaUTM',
			'Anga-UTM',
			'drone traffic management',
			'UTM',
			'LAANC',
			'GeoDjango',
			'UAV airspace Kenya',
		],
		image: {
			src: '/anga-utm.webp',
			width: 762,
			height: 442,
			alt: 'AngaUTM drone flight plan and airspace boundaries on a map of Nairobi',
		},
	},
];
