import type { Lang, Localized } from '../i18n/ui';

/** CV content. Kept next to the site data so both stay in sync. */
export interface CvRole {
	company: string;
	title: Localized;
	period: Localized;
	location?: Localized;
	link?: { label: string; href: string };
	bullets: Localized[];
}

export const cvLabels: Record<Lang, Record<string, string>> = {
	en: {
		role: 'Full-stack developer',
		location: 'Montevideo, Uruguay',
		profile: 'Profile',
		experience: 'Experience',
		education: 'Education',
		skills: 'Skills',
		languages: 'Languages',
		portfolio: 'Portfolio',
	},
	es: {
		role: 'Desarrollador full stack',
		location: 'Montevideo, Uruguay',
		profile: 'Perfil',
		experience: 'Experiencia',
		education: 'Formación',
		skills: 'Habilidades',
		languages: 'Idiomas',
		portfolio: 'Portfolio',
	},
};

export const cvProfile: Localized = {
	en: 'Self-taught full-stack developer with 5+ years building web and mobile products. Co-founder and sole developer of BeScoutr, a soccer scouting platform I built end to end, and creator of CAD IT Campus, the platform that runs an Autodesk training academy. I care about the problem before the stack, and I am comfortable owning frontend, backend, data and deployment.',
	es: 'Desarrollador full stack autodidacta con más de 5 años construyendo productos web y mobile. Cofundador y único desarrollador de BeScoutr, una plataforma de scouting de fútbol que construí de punta a punta, y creador de CAD IT Campus, la plataforma que gestiona una academia de capacitación Autodesk. Me importa entender el problema antes que el stack, y me siento cómodo haciéndome cargo de frontend, backend, datos y despliegue.',
};

export const cvExperience: CvRole[] = [
	{
		company: 'CAD IT',
		title: { en: 'Technology consultant & support', es: 'Consultor tecnológico y soporte' },
		period: { en: '2025 — Present', es: '2025 — Actualidad' },
		link: { label: 'campus.cadit.com.uy', href: 'https://campus.cadit.com.uy/' },
		bullets: [
			{
				en: 'Designed and built Campus, an academic and commercial platform that replaced spreadsheets: WhatsApp inbox with an AI agent, courses and schedules, attendance, invoicing and collections, and student and teacher portals.',
				es: 'Diseñé y desarrollé Campus, una plataforma académica y comercial que reemplazó planillas: bandeja de WhatsApp con agente de IA, cursos y cronogramas, asistencia, facturación y cobranza, y portales para alumnos y profesores.',
			},
			{
				en: 'Next.js 15, React 19, strict TypeScript, PostgreSQL with row-level security, Drizzle and Docker; capability-based permissions, architecture tests and Playwright end-to-end flows.',
				es: 'Next.js 15, React 19, TypeScript estricto, PostgreSQL con row-level security, Drizzle y Docker; permisos por capacidades, tests de arquitectura y flujos de punta a punta con Playwright.',
			},
			{
				en: 'Designed and built the company website (cadit.com.uy) and provide technology consulting and support to the team.',
				es: 'Diseñé y desarrollé el sitio de la empresa (cadit.com.uy) y brindo consultoría tecnológica y soporte al equipo.',
			},
		],
	},
	{
		company: 'BeScoutr',
		title: { en: 'Co-founder & sole developer', es: 'Cofundador y único desarrollador' },
		period: { en: '2024 — Present', es: '2024 — Actualidad' },
		link: { label: 'bescoutr.com', href: 'https://bescoutr.com/' },
		bullets: [
			{
				en: 'Co-founded a platform where soccer scouts create, share and monetize player reports, together with two professional scouts and a youth coach. Built the whole product alone: web app, API, landing and infrastructure.',
				es: 'Cofundé una plataforma donde scouts de fútbol crean, comparten y monetizan informes de jugadores, junto a dos scouts profesionales y un entrenador de juveniles. Construí todo el producto solo: app web, API, landing e infraestructura.',
			},
			{
				en: 'Next.js and an Express 5 + TypeScript API on MongoDB; real-time chat and notifications with Socket.IO, Redis caching and rate limiting, PDF report generation and an English/Spanish interface.',
				es: 'Next.js y una API en Express 5 + TypeScript sobre MongoDB; chat y notificaciones en tiempo real con Socket.IO, caché y rate limiting con Redis, generación de informes en PDF e interfaz en inglés y español.',
			},
		],
	},
	{
		company: 'Freelance',
		title: { en: 'Full-stack developer & web designer', es: 'Desarrollador full stack y diseñador web' },
		period: { en: '2024 — Present', es: '2024 — Actualidad' },
		bullets: [
			{
				en: 'Cameltrace (cameltrace.app): created a multi-tenant CRM with WhatsApp, email, AI contact enrichment and semantic search; in production for Agro en Punta. Next.js 15, MongoDB, Node.js and Docker on a VPS with CI/CD.',
				es: 'Cameltrace (cameltrace.app): creé un CRM multi-tenant con WhatsApp, email, enriquecimiento de contactos con IA y búsqueda semántica; en producción para Agro en Punta. Next.js 15, MongoDB, Node.js y Docker en un VPS con CI/CD.',
			},
			{
				en: 'Pooldior (pooldior.uy): designed and built the website of a fiberglass pool maker in Astro, with a model catalog and quotes through WhatsApp.',
				es: 'Pooldior (pooldior.uy): diseñé y desarrollé en Astro el sitio de un fabricante de piscinas, con catálogo de modelos y cotización por WhatsApp.',
			},
			{
				en: 'Landing pages for two professionals in Mexico, a coach in Mexico City (Next.js) and a clinical psychologist in Cancún (Astro), designed to turn visits into first sessions.',
				es: 'Landings para dos profesionales en México, una coach en Ciudad de México (Next.js) y una psicóloga clínica en Cancún (Astro), pensadas para convertir visitas en primeras sesiones.',
			},
		],
	},
	{
		company: 'Ventia',
		title: { en: 'Full-stack developer | Development lead', es: 'Desarrollador full stack | Líder de desarrollo' },
		period: { en: 'Jul 2023 — Dec 2024', es: 'Jul 2023 — Dic 2024' },
		bullets: [
			{
				en: 'Led development of custom solutions for clients, from design to delivery, with React, Next.js, TypeScript, Node.js and MongoDB.',
				es: 'Lideré el desarrollo de soluciones a medida para clientes, del diseño a la entrega, con React, Next.js, TypeScript, Node.js y MongoDB.',
			},
			{
				en: 'Improved database performance and application efficiency.',
				es: 'Optimicé el rendimiento de bases de datos y la eficiencia de las aplicaciones.',
			},
		],
	},
	{
		company: 'Tata Consultancy Services',
		title: { en: 'Salesforce developer', es: 'Desarrollador Salesforce' },
		period: { en: 'Sep 2022 — Jul 2023', es: 'Set 2022 — Jul 2023' },
		bullets: [
			{
				en: 'Built and maintained Salesforce solutions on Marketing, Sales and Service Cloud, and integrated sales and marketing automation into existing workflows.',
				es: 'Desarrollé y mantuve soluciones en Salesforce Marketing, Sales y Service Cloud, e integré automatización de ventas y marketing en flujos de trabajo existentes.',
			},
		],
	},
	{
		company: 'E-Trax',
		title: { en: 'Mobile & web developer', es: 'Desarrollador mobile y web' },
		period: { en: 'Aug 2021 — Sep 2022', es: 'Ago 2021 — Set 2022' },
		bullets: [
			{
				en: 'Built mobile apps for startups in React Native, and e-commerce sites and websites with WordPress and React.',
				es: 'Desarrollé apps móviles para startups en React Native, y e-commerce y sitios web con WordPress y React.',
			},
		],
	},
];

export const cvEducation: { title: Localized; school: string; period?: string }[] = [
	{ title: { en: 'AI Automation career', es: 'Carrera de AI Automation' }, school: 'Coderhouse' },
	{ title: { en: 'Full-stack developer career', es: 'Carrera de desarrollo full stack' }, school: 'Coderhouse', period: '2022' },
];

export const cvSkills: { group: Localized; items: string | Localized }[] = [
	{ group: { en: 'Frontend', es: 'Frontend' }, items: 'TypeScript, React, Next.js, Astro, Tailwind CSS, React Native' },
	{ group: { en: 'Backend', es: 'Backend' }, items: 'Node.js, Express, REST APIs, Socket.IO, Zod, Auth (JWT, NextAuth)' },
	{ group: { en: 'Data', es: 'Datos' }, items: 'PostgreSQL, Drizzle, MongoDB, Mongoose, Redis' },
	{ group: { en: 'Infra & quality', es: 'Infra y calidad' }, items: 'Docker, GitHub Actions, Vercel, Playwright, Git' },
	{
		group: { en: 'AI', es: 'IA' },
		items: {
			en: 'AI agents, RAG, LLM APIs (Anthropic, OpenAI, Gemini), automation',
			es: 'Agentes de IA, RAG, APIs de LLM (Anthropic, OpenAI, Gemini), automatización',
		},
	},
	{ group: { en: 'Other', es: 'Otros' }, items: 'Salesforce, WordPress, Firebase' },
];

export const cvLanguages: Localized[] = [
	{ en: 'Spanish (native)', es: 'Español (nativo)' },
	{ en: 'English (intermediate)', es: 'Inglés (intermedio)' },
];
