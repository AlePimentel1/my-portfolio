export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

/** A string available in every supported language. */
export type Localized = Record<Lang, string>;

export const ui = {
	en: {
		'meta.title': 'Alessandro Pimentel · Full-stack developer',
		'meta.description':
			'Full-stack developer from Uruguay. Co-founder and sole developer of BeScoutr. I build products end to end: product thinking, architecture and delivery.',
		'nav.work': 'Work',
		'nav.experience': 'Experience',
		'nav.about': 'About',
		'nav.contact': 'Contact',
		'nav.cv': 'Download CV',
		'nav.skip': 'Skip to content',
		'nav.switch': 'Ver en español',
		'hero.tagline.pre': 'I build',
		'hero.tagline.em': 'products',
		'hero.tagline.post': 'end to end.',
		'hero.intro':
			'Full-stack developer and co-founder of BeScoutr, where I built the whole platform on my own. I take ideas from the first conversation to production: what to build, how to architect it, and shipping it.',
		'hero.now': 'Now',
		'hero.nowRole': 'Technology consultant at CAD IT',
		'hero.based': 'Based in',
		'hero.location': 'Montevideo, Uruguay',
		'hero.seeWork': 'See the work',
		'hero.portraitAlt': 'Portrait of Alessandro Pimentel',
		'about.title': 'About',
		'about.lead':
			'Self-taught since day one. I learn by building: I pick up an idea, figure out what it needs, and ship it. I care about why something exists before I decide how to code it, because the point is solving a real problem for real people.',
		'about.p1':
			'Since 2021 I have built mobile apps, Salesforce solutions, client platforms and websites. In 2024 I co-founded BeScoutr with two professional scouts and a youth coach, and I built the entire product: app, API, landing and infrastructure.',
		'about.p2':
			'Today I work as a technology consultant at CAD IT, where I also designed and built their website and Campus, the platform that runs the academy from the first WhatsApp message to the final certificate.',
		'principles.title': 'How I work',
		'principles.1.t': 'Product before stack',
		'principles.1.d': 'I start from the problem and the people who have it. Technology comes second.',
		'principles.2.t': 'Learn by shipping',
		'principles.2.d': 'If I do not know a tool, I learn it on a real project and take it to production.',
		'principles.3.t': 'Own the whole thing',
		'principles.3.d': 'Frontend, backend, data, deploys. I am comfortable being responsible for all of it.',
		'principles.4.t': 'Open to feedback',
		'principles.4.d': 'I ask when I do not know, and I keep learning from the people around me.',
		'work.title': 'Selected work',
		'work.intro': 'Products and websites in production. Each one has a live link and a case study.',
		'work.view': 'Case study',
		'work.live': 'Live site',
		'experience.title': 'Experience',
		'experience.present': 'Present',
		'stack.title': 'Stack',
		'stack.intro': 'What I use day to day. I pick tools for the problem, and learn new ones when a project needs them.',
		'contact.title.pre': 'Got a role',
		'contact.title.em': 'in mind?',
		'contact.body': 'I am open to full-time roles and interesting projects. Write to me and I will get back to you.',
		'contact.copy': 'Copy email',
		'contact.copied': 'Email copied',
		'footer.built': 'Designed and built by Alessandro Pimentel.',
		'footer.top': 'Back to top',
		'case.back': 'All work',
		'case.role': 'Role',
		'case.period': 'Period',
		'case.type': 'Type',
		'case.stack': 'Stack',
		'case.problem': 'The problem',
		'case.built': 'What I built',
		'case.decisions': 'Technical decisions',
		'case.next': 'Next project',
		'notFound.title': 'Page not found',
		'notFound.body': 'This page does not exist. It may have moved.',
		'notFound.home': 'Go to the home page',
	},
	es: {
		'meta.title': 'Alessandro Pimentel · Desarrollador full stack',
		'meta.description':
			'Desarrollador full stack de Uruguay. Cofundador y único desarrollador de BeScoutr. Construyo productos de punta a punta: visión de producto, arquitectura y entrega.',
		'nav.work': 'Proyectos',
		'nav.experience': 'Experiencia',
		'nav.about': 'Sobre mí',
		'nav.contact': 'Contacto',
		'nav.cv': 'Descargar CV',
		'nav.skip': 'Saltar al contenido',
		'nav.switch': 'View in English',
		'hero.tagline.pre': 'Construyo',
		'hero.tagline.em': 'productos',
		'hero.tagline.post': 'de punta a punta.',
		'hero.intro':
			'Desarrollador full stack y cofundador de BeScoutr, donde construí toda la plataforma solo. Llevo las ideas desde la primera conversación hasta producción: qué construir, cómo diseñar la arquitectura y ponerlo en marcha.',
		'hero.now': 'Hoy',
		'hero.nowRole': 'Consultor tecnológico en CAD IT',
		'hero.based': 'Desde',
		'hero.location': 'Montevideo, Uruguay',
		'hero.seeWork': 'Ver proyectos',
		'hero.portraitAlt': 'Retrato de Alessandro Pimentel',
		'about.title': 'Sobre mí',
		'about.lead':
			'Autodidacta desde el primer día. Aprendo construyendo: tomo una idea, entiendo qué necesita y la llevo a producción. Me importa entender por qué existe algo antes de decidir cómo programarlo, porque el objetivo es resolver un problema real para personas reales.',
		'about.p1':
			'Desde 2021 construí apps móviles, soluciones en Salesforce, plataformas para clientes y sitios web. En 2024 cofundé BeScoutr junto a dos scouts profesionales y un entrenador de juveniles, y desarrollé el producto completo: app, API, landing e infraestructura.',
		'about.p2':
			'Hoy trabajo como consultor tecnológico en CAD IT, donde además diseñé y desarrollé su sitio web y Campus, la plataforma que gestiona la academia desde el primer mensaje de WhatsApp hasta el certificado final.',
		'principles.title': 'Cómo trabajo',
		'principles.1.t': 'Producto antes que stack',
		'principles.1.d': 'Empiezo por el problema y por quién lo tiene. La tecnología viene después.',
		'principles.2.t': 'Aprender entregando',
		'principles.2.d': 'Si no conozco una herramienta, la aprendo en un proyecto real y la llevo a producción.',
		'principles.3.t': 'Hacerme cargo de todo',
		'principles.3.d': 'Frontend, backend, datos, despliegues. Me siento cómodo siendo responsable de todo.',
		'principles.4.t': 'Abierto al feedback',
		'principles.4.d': 'Pregunto cuando no sé y sigo aprendiendo de la gente que tengo alrededor.',
		'work.title': 'Proyectos',
		'work.intro': 'Productos y sitios web en producción. Cada uno tiene su link y su caso de estudio.',
		'work.view': 'Caso de estudio',
		'work.live': 'Ver sitio',
		'experience.title': 'Experiencia',
		'experience.present': 'Actualidad',
		'stack.title': 'Stack',
		'stack.intro': 'Lo que uso en el día a día. Elijo herramientas según el problema y aprendo nuevas cuando un proyecto lo pide.',
		'contact.title.pre': '¿Tenés un puesto',
		'contact.title.em': 'en mente?',
		'contact.body': 'Estoy abierto a puestos full time y proyectos interesantes. Escribime y te respondo.',
		'contact.copy': 'Copiar email',
		'contact.copied': 'Email copiado',
		'footer.built': 'Diseñado y desarrollado por Alessandro Pimentel.',
		'footer.top': 'Volver arriba',
		'case.back': 'Todos los proyectos',
		'case.role': 'Rol',
		'case.period': 'Período',
		'case.type': 'Tipo',
		'case.stack': 'Stack',
		'case.problem': 'El problema',
		'case.built': 'Qué construí',
		'case.decisions': 'Decisiones técnicas',
		'case.next': 'Siguiente proyecto',
		'notFound.title': 'Página no encontrada',
		'notFound.body': 'Esta página no existe. Puede que se haya movido.',
		'notFound.home': 'Ir al inicio',
	},
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
	return (key: UiKey) => ui[lang][key] ?? ui[defaultLang][key];
}

/** Path for the given language: English has no prefix, Spanish lives under /es. */
export function localizePath(lang: Lang, path = '/') {
	const clean = path.startsWith('/') ? path : `/${path}`;
	if (lang === defaultLang) return clean;
	return clean === '/' ? '/es/' : `/es${clean}`;
}

export function getLangFromUrl(url: URL): Lang {
	const [, first] = url.pathname.split('/');
	return first === 'es' ? 'es' : 'en';
}

/** Same page in the other language. */
export function alternatePath(url: URL, target: Lang) {
	const stripped = url.pathname.replace(/^\/es(\/|$)/, '/');
	return localizePath(target, stripped);
}
