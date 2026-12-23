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
	codeRepository?: string;
	programmingLanguage?: string;
	schemaType: 'WebApplication' | 'SoftwareSourceCode';
	applicationCategory: string;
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
		applicationCategory: 'CivicApplication',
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
		tagline: 'Open-source aircraft conceptual design, aerodynamics, and performance software.',
		metaTitle: 'Ostrich — Open-Source Aircraft Design Software | Geoffrey Nyaga',
		metaDescription:
			'Ostrich is open-source aircraft design software by Geoffrey Nyaga for conceptual sizing, aerodynamics, lifting-line theory, and aircraft performance analysis.',
		summary:
			'Open-source aircraft conceptual design software (formerly Kenya-One) for take-off weight estimation, wing sizing, aerodynamics, lifting-line theory, and performance analysis.',
		details: [
			'Ostrich (formerly Kenya-One) began in the Aerospace Department at the Technical University of Kenya to estimate take-off weight, wing area, and conceptual aircraft sizing.',
			'Built in open-source TypeScript, it brings aerodynamics, lifting-line theory, and performance analysis into modern engineering tooling—exploring both general aviation aircraft and drone design assumptions.',
		],
		highlights: [
			'Conceptual aircraft design, take-off weight & wing area sizing',
			'Aerodynamics and lifting-line theory performance analysis',
			'Open-source engineering software written in TypeScript',
		],
		externalUrl: 'https://github.com/geoffreynyaga/ostrich',
		externalLabel: 'View Ostrich on GitHub',
		codeRepository: 'https://github.com/geoffreynyaga/ostrich',
		programmingLanguage: 'TypeScript',
		schemaType: 'SoftwareSourceCode',
		applicationCategory: 'EngineeringApplication',
		keywords: [
			'Ostrich',
			'Kenya-One',
			'open-source aircraft design software',
			'take-off weight estimation',
			'aerodynamics',
			'lifting-line theory',
			'aircraft performance',
			'Geoffrey Nyaga',
		],
	},
	{
		slug: 'anga-utm',
		name: 'AngaUTM',
		drawingNo: 'GN-P03',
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
