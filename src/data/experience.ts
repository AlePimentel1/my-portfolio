import type { Localized } from '../i18n/ui';

export interface Role {
	company: string;
	href?: string;
	title: Localized;
	/** Year or "Mon YYYY". `end: null` means current. `undefined` hides the end. */
	start: string;
	end?: string | null;
	location: Localized;
	summary: Localized;
	tags: string[];
}

const uy: Localized = { en: 'Uruguay', es: 'Uruguay' };

export const experience: Role[] = [
	{
		company: 'CAD IT',
		href: 'https://cadit.com.uy/',
		title: { en: 'Technology consultant & support', es: 'Consultor tecnológico y soporte' },
		start: '2025',
		end: null,
		location: uy,
		summary: {
			en: 'Technology consulting and support for an Autodesk training center and BIM consultancy. Designed and built the company website and Campus, the platform that runs its academic and commercial operation.',
			es: 'Consultoría tecnológica y soporte para un centro de capacitación Autodesk y consultora BIM. Diseñé y desarrollé el sitio de la empresa y Campus, la plataforma que gestiona su operación académica y comercial.',
		},
		tags: ['Next.js', 'PostgreSQL', 'Docker', 'AI agents'],
	},
	{
		company: 'BeScoutr',
		href: 'https://bescoutr.com/',
		title: { en: 'Co-founder & sole developer', es: 'Cofundador y único desarrollador' },
		start: '2024',
		end: null,
		location: { en: 'Uruguay & Mexico', es: 'Uruguay y México' },
		summary: {
			en: 'Co-founded a soccer scouting platform with two professional scouts and a youth coach. Built and run the whole product alone: web app, API, landing, database and infrastructure.',
			es: 'Cofundé una plataforma de scouting de fútbol junto a dos scouts profesionales y un entrenador de juveniles. Desarrollo y mantengo todo el producto solo: app web, API, landing, base de datos e infraestructura.',
		},
		tags: ['Next.js', 'Express', 'MongoDB', 'Socket.IO'],
	},
	{
		company: 'Freelance',
		title: { en: 'Full-stack developer & web designer', es: 'Desarrollador full stack y diseñador web' },
		start: '2024',
		end: null,
		location: uy,
		summary: {
			en: 'Websites and custom software for businesses: design, development and launch. Clients include Pooldior.',
			es: 'Sitios web y software a medida para empresas: diseño, desarrollo y puesta en producción. Entre los clientes, Pooldior.',
		},
		tags: ['Astro', 'Next.js', 'SEO'],
	},
	{
		company: 'Ventia',
		title: { en: 'Full-stack developer & development lead', es: 'Desarrollador full stack y líder de desarrollo' },
		start: '2023',
		end: '2024',
		location: uy,
		summary: {
			en: 'Built custom solutions for clients across the stack: frontends in React, APIs in Node.js and Express, data in MongoDB.',
			es: 'Desarrollé soluciones a medida para clientes en todo el stack: frontends en React, APIs en Node.js y Express, datos en MongoDB.',
		},
		tags: ['React', 'Node.js', 'Express', 'MongoDB'],
	},
	{
		company: 'Tata Consultancy Services',
		title: { en: 'Salesforce developer', es: 'Desarrollador Salesforce' },
		start: '2022',
		end: '2023',
		location: uy,
		summary: {
			en: 'Custom Salesforce development on Marketing Cloud and Sales & Service Cloud for Johnson & Johnson.',
			es: 'Desarrollo a medida en Salesforce Marketing Cloud y Sales & Service Cloud para Johnson & Johnson.',
		},
		tags: ['Salesforce'],
	},
	{
		company: 'E-Trax',
		title: { en: 'Frontend & mobile developer', es: 'Desarrollador frontend y mobile' },
		start: '2021',
		end: '2022',
		location: uy,
		summary: {
			en: 'Mobile app in React Native for a startup, e-commerce sites in WordPress, graphic design and marketing email templates.',
			es: 'App móvil en React Native para una startup, e-commerce en WordPress, diseño gráfico y templates de email para campañas.',
		},
		tags: ['React Native', 'WordPress'],
	},
];

export interface Study {
	school: string;
	href?: string;
	title: Localized;
	period?: string;
	summary: Localized;
}

export const education: Study[] = [
	{
		school: 'Coderhouse',
		href: 'https://www.coderhouse.com/uy/carreras/carrera-ai-automation',
		title: { en: 'AI Automation career', es: 'Carrera de AI Automation' },
		summary: {
			en: 'Automation architectures that connect services and models, AI agents that carry out tasks end to end, and RAG over dynamic knowledge bases.',
			es: 'Arquitecturas de automatización que integran servicios y modelos, agentes de IA que resuelven tareas de punta a punta y RAG sobre bases de conocimiento dinámicas.',
		},
	},
	{
		school: 'Coderhouse',
		title: { en: 'Full-stack developer career', es: 'Carrera de desarrollo full stack' },
		period: '2022 — 2023',
		summary: {
			en: 'JavaScript, React, Node.js, Express and MongoDB, on top of what I had already taught myself.',
			es: 'JavaScript, React, Node.js, Express y MongoDB, sobre lo que ya había aprendido por mi cuenta.',
		},
	},
];

export const stack: { group: Localized; items: string[] }[] = [
	{ group: { en: 'Frontend', es: 'Frontend' }, items: ['TypeScript', 'React', 'Next.js', 'Astro', 'Tailwind CSS', 'Zustand', 'TanStack Query', 'React Native'] },
	{ group: { en: 'Backend', es: 'Backend' }, items: ['Node.js', 'Express', 'Next.js API routes', 'Socket.IO', 'Zod', 'Auth (JWT, NextAuth)'] },
	{ group: { en: 'Data', es: 'Datos' }, items: ['PostgreSQL', 'Drizzle ORM', 'MongoDB', 'Mongoose', 'Redis', 'Row-level security'] },
	{ group: { en: 'Infra & quality', es: 'Infra y calidad' }, items: ['Docker', 'Vercel', 'Cloudflare R2', 'Playwright', 'Sentry', 'Git'] },
	{ group: { en: 'AI & automation', es: 'IA y automatización' }, items: ['AI agents', 'RAG', 'WhatsApp integrations', 'Workflow automation'] },
];
