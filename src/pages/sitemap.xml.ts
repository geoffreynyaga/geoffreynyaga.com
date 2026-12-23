import type { APIRoute } from 'astro';
import { topProjects } from '../data/topProjects';

interface SitemapImage {
	loc: string;
	title: string;
	caption: string;
}

interface SitemapEntry {
	path: string;
	priority: string;
	changefreq: string;
	images?: SitemapImage[];
}

const entries: SitemapEntry[] = [
	{
		path: '/',
		priority: '1.0',
		changefreq: 'monthly',
		images: [
			{
				loc: '/og-image.png',
				title: 'Geoffrey Nyaga — Aircraft Design & Software Engineering',
				caption: 'Geoffrey Nyaga portfolio featuring KuraZetu, Ostrich, ADAM, and AngaUTM',
			},
			{
				loc: '/kura-zetu.webp',
				title: 'KuraZetu',
				caption: 'KuraZetu polling station search and citizen election tally web application',
			},
			{
				loc: '/anga-utm.webp',
				title: 'AngaUTM Drone Traffic Management',
				caption: 'Drone flight plan and airspace boundaries on a map of Nairobi',
			},
			{
				loc: '/kenya-one.webp',
				title: 'Ostrich Twin-Engine Aircraft',
				caption: 'Twin-engine general aviation aircraft design from Ostrich (formerly Kenya-One)',
			},
			{
				loc: '/kenya-one-sizing.webp',
				title: 'Ostrich Weight Sizing Plot',
				caption: 'Take-off weight sizing plot comparing four aircraft conceptual design methods',
			},
			{
				loc: '/multipass-run.webp',
				title: 'Multipass Run VS Code Extension',
				caption: 'VS Code sidebar extension for managing Ubuntu virtual machines with Multipass',
			},
			{
				loc: '/kenyan-engineer.webp',
				title: 'Kenyan Engineer YouTube Channel',
				caption: 'Software engineering tutorials by Geoffrey Nyaga on YouTube',
			},
		],
	},
	...topProjects.map((project) => ({
		path: `/projects/${project.slug}/`,
		priority: '0.9',
		changefreq: 'monthly',
		images:
			project.slug === 'ostrich'
				? [
						{
							loc: '/kenya-one.webp',
							title: 'Ostrich — Open-Source Aircraft Design Software',
							caption: 'Twin-engine aircraft conceptual design in Ostrich (formerly Kenya-One)',
						},
						{
							loc: '/kenya-one-sizing.webp',
							title: 'Ostrich Weight Sizing Plot',
							caption: 'Aircraft take-off weight sizing comparison across four conceptual design methods',
						},
					]
				: [
						project.image
							? {
									loc: project.image.src,
									title: `${project.name} — ${project.category}`,
									caption: project.image.alt,
								}
							: {
									loc: '/og-image.png',
									title: `${project.name} — ${project.category}`,
									caption: project.tagline,
								},
					],
	})),
];

function escapeXml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}

export const GET: APIRoute = ({ site }) => {
	const origin = (site?.toString() ?? 'https://geoffreynyaga.com').replace(/\/$/, '');
	const lastmod = new Date().toISOString().split('T')[0];

	const urlsXml = entries
		.map((entry) => {
			const imagesXml = (entry.images ?? [])
				.map(
					(img) => `    <image:image>
      <image:loc>${origin}${img.loc}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
      <image:caption>${escapeXml(img.caption)}</image:caption>
    </image:image>`
				)
				.join('\n');

			return `  <url>
    <loc>${origin}${entry.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>${imagesXml ? '\n' + imagesXml : ''}
  </url>`;
		})
		.join('\n');

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlsXml}
</urlset>
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
		},
	});
};
