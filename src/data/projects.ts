import type { Localized } from '../i18n/ui';

export interface Project {
	slug: string;
	name: string;
	href: string;
	image: string;
	year: string;
	type: Localized;
	role: Localized;
	/** One line for the work index. */
	tagline: Localized;
	/** Two or three sentences for meta descriptions and the case study intro. */
	summary: Localized;
	problem: Localized;
	built: Localized[];
	decisions: Localized[];
	stack: string[];
}

export const projects: Project[] = [
	{
		slug: 'bescoutr',
		name: 'BeScoutr',
		href: 'https://bescoutr.com/',
		image: '/assets/projects/bescoutr.webp',
		year: '2024 —',
		type: { en: 'Startup · Product', es: 'Startup · Producto' },
		role: { en: 'Co-founder & sole developer', es: 'Cofundador y único desarrollador' },
		tagline: {
			en: 'A scouting network where scouts create, share and monetize player reports.',
			es: 'Una red de scouting donde los scouts crean, comparten y monetizan informes de jugadores.',
		},
		summary: {
			en: 'BeScoutr professionalizes independent football scouting. Scouts and analysts write structured player reports, build a public profile, connect with clubs and agencies, and earn from their work. I co-founded it and built the entire product on my own.',
			es: 'BeScoutr profesionaliza el scouting independiente de fútbol. Scouts y analistas escriben informes estructurados de jugadores, arman un perfil público, se conectan con clubes y agencias, y generan ingresos con su trabajo. Lo cofundé y construí todo el producto solo.',
		},
		problem: {
			en: 'Independent scouts keep their work scattered across spreadsheets, PDFs and chats. It is hard to show to clubs and almost impossible to get paid for. Four friends, two professional scouts at a first-division club, a youth coach and me as the developer, set out to give that work a professional home.',
			es: 'Los scouts independientes tienen su trabajo disperso en planillas, PDFs y chats. Es difícil mostrarlo a los clubes y casi imposible cobrar por él. Cuatro amigos, dos scouts profesionales de un club de primera división, un entrenador de juveniles y yo como desarrollador, nos propusimos darle a ese trabajo un lugar profesional.',
		},
		built: [
			{
				en: 'Report editor with templates and free-form reports, ratings and a projection of the league, team and role that fits each player, exported to branded PDF.',
				es: 'Editor de informes con plantillas y formato libre, evaluaciones y proyección de liga, equipo y rol para cada jugador, con exportación a PDF.',
			},
			{
				en: 'Player database with advanced search, shortlists, shadow teams and rankings.',
				es: 'Base de datos de jugadores con búsqueda avanzada, shortlists, equipos sombra y rankings.',
			},
			{
				en: 'Social layer: profiles, follows, posts, articles, comments, notifications and real-time messaging.',
				es: 'Capa social: perfiles, seguidores, publicaciones, artículos, comentarios, notificaciones y mensajería en tiempo real.',
			},
			{
				en: 'Marketing landing, transactional email, analytics and a bilingual interface (English and Spanish).',
				es: 'Landing comercial, emails transaccionales, analítica e interfaz bilingüe (inglés y español).',
			},
		],
		decisions: [
			{
				en: 'A separate Express 5 API instead of only Next.js API routes. Real-time chat, scheduled jobs and PDF rendering with a headless browser need a long-running server, which serverless functions do not give you.',
				es: 'Una API separada en Express 5 en lugar de solo API routes de Next.js. El chat en tiempo real, las tareas programadas y la generación de PDF con un navegador headless necesitan un servidor que esté siempre encendido, y las funciones serverless no lo dan.',
			},
			{
				en: 'Three auth levels on the API: optional, cached and strict. Reading the feed trusts a short-lived user cache; editing a draft or generating a PDF always checks the database. Each endpoint pays only for the freshness it needs.',
				es: 'Tres niveles de autenticación en la API: opcional, cacheado y estricto. Leer el feed confía en un caché corto del usuario; editar un borrador o generar un PDF siempre consulta la base. Cada endpoint paga solo la frescura que necesita.',
			},
			{
				en: 'Reports modeled with Mongoose discriminators. Template and free-form reports live in one collection, so search, feeds and permissions query a single place, while each type keeps its own schema.',
				es: 'Informes modelados con discriminators de Mongoose. Los informes con plantilla y los de formato libre viven en una colección, así que búsqueda, feed y permisos consultan un solo lugar, y cada tipo mantiene su propio esquema.',
			},
			{
				en: 'Views and interactions are buffered in memory and written in batches. Analytics never adds a database write to every page view.',
				es: 'Las vistas e interacciones se acumulan en memoria y se escriben en lotes. La analítica nunca agrega una escritura a la base por cada visita.',
			},
			{
				en: 'Socket.IO with one room per conversation and one per user. Messages and notifications reach only who should see them, without polling.',
				es: 'Socket.IO con una sala por conversación y otra por usuario. Mensajes y notificaciones llegan solo a quien corresponde, sin polling.',
			},
		],
		stack: ['Next.js', 'TypeScript', 'Express 5', 'MongoDB', 'Socket.IO', 'Redis', 'Cloudflare R2', 'next-intl'],
	},
	{
		slug: 'cadit-campus',
		name: 'CAD IT Campus',
		href: 'https://campus.cadit.com.uy/',
		image: '/assets/projects/campus.webp',
		year: '2025 —',
		type: { en: 'Platform · Internal product', es: 'Plataforma · Producto interno' },
		role: { en: 'Design, architecture and development', es: 'Diseño, arquitectura y desarrollo' },
		tagline: {
			en: 'One system for a training academy, from the first WhatsApp message to the certificate.',
			es: 'Un solo sistema para una academia, desde el primer mensaje de WhatsApp hasta el certificado.',
		},
		summary: {
			en: 'Campus replaces the spreadsheets and loose tools of an Autodesk training academy with one platform: sales, classes, billing, and portals for students and teachers. Open source (MIT) and self-hosted.',
			es: 'Campus reemplaza las planillas y herramientas sueltas de una academia de capacitación Autodesk por una sola plataforma: ventas, clases, facturación y portales para alumnos y profesores. Open source (MIT) y self-hosted.',
		},
		problem: {
			en: 'Leads arrived by WhatsApp, courses lived in spreadsheets, payments in another tool, and nobody had the full picture of a student from first contact to certificate.',
			es: 'Los interesados llegaban por WhatsApp, los cursos vivían en planillas, los pagos en otra herramienta, y nadie tenía la foto completa de un alumno desde el primer contacto hasta el certificado.',
		},
		built: [
			{
				en: 'Sales: a real-time WhatsApp inbox with an AI agent that answers and hands off, lead follow-up with reminders, email campaigns, and a lab that tests the agent against simulated conversations.',
				es: 'Comercial: bandeja de WhatsApp en tiempo real con un agente de IA que atiende y deriva, seguimiento de leads con recordatorios, campañas de email y un laboratorio que evalúa al agente con conversaciones simuladas.',
			},
			{
				en: 'Academics: courses, groups and specializations, schedules across time zones with breaks and automatic make-up classes, attendance, and Zoom recordings attached to each class.',
				es: 'Académico: cursos, grupos y especializaciones, cronogramas con zonas horarias, recesos y reemplazo automático de clases suspendidas, asistencia y grabaciones de Zoom asignadas a cada clase.',
			},
			{
				en: 'Administration: invoicing, installments and overdue tracking, corporate sales, costs per group and a yearly target in USD at the official exchange rate.',
				es: 'Administración: facturación, cuotas y morosidad, ventas a empresas, costos por grupo y objetivo anual en USD con cotización oficial.',
			},
			{
				en: 'Portals: students see courses, submissions, rubric grading, PDF certificates and push notices; teachers see their groups and hours.',
				es: 'Portales: el alumno ve cursos, entregas, correcciones con rúbrica, certificados en PDF y avisos push; el profesor ve sus grupos y su carga horaria.',
			},
		],
		decisions: [
			{
				en: 'Multi-tenancy enforced by PostgreSQL row-level security, not only by filters in the code. A query that forgets a filter still cannot read another tenant\'s data.',
				es: 'Multi-tenancy aplicado con row-level security de PostgreSQL, no solo con filtros en el código. Una consulta que se olvide un filtro igual no puede leer datos de otro tenant.',
			},
			{
				en: 'Permissions by editable capabilities instead of fixed roles, with tests that fail if code compares role names. The academy can create a new role without a deploy.',
				es: 'Permisos por capacidades editables en lugar de roles fijos, con tests que fallan si el código compara nombres de rol. La academia puede crear un rol nuevo sin un deploy.',
			},
			{
				en: 'Sensitive data never reaches the teacher portal: it cannot query amounts or contacts, and missing access answers 404, never 403, so it does not even confirm the data exists.',
				es: 'Los datos sensibles no llegan al portal del profesor: no puede consultar montos ni contactos, y la falta de acceso responde 404, nunca 403, así ni siquiera confirma que el dato existe.',
			},
			{
				en: 'One home for each business rule (attendance, amounts, schedules, invoicing), guarded by architecture tests. A rule cannot quietly get a second implementation somewhere else.',
				es: 'Un solo lugar para cada regla de negocio (asistencia, montos, horarios, facturación), protegido por tests de arquitectura. Una regla no puede aparecer duplicada en otro lado sin que falle un test.',
			},
			{
				en: 'Every integration (WhatsApp, Microsoft Graph, Zoom, exchange rates) behind a single adapter. Changing a provider touches one place, and Playwright runs full flows against mocks instead of real services.',
				es: 'Cada integración (WhatsApp, Microsoft Graph, Zoom, cotizaciones) detrás de un único adaptador. Cambiar un proveedor toca un solo lugar, y Playwright corre flujos completos contra mocks en lugar de servicios reales.',
			},
		],
		stack: ['Next.js 15', 'React 19', 'TypeScript', 'PostgreSQL', 'Drizzle', 'Docker', 'Playwright', 'AI agents'],
	},
	{
		slug: 'cadit',
		name: 'CAD IT',
		href: 'https://cadit.com.uy/',
		image: '/assets/projects/cadit.webp',
		year: '2025',
		type: { en: 'Website · Design & build', es: 'Sitio web · Diseño y desarrollo' },
		role: { en: 'Design and development', es: 'Diseño y desarrollo' },
		tagline: {
			en: 'Website for a BIM consultancy and Autodesk training center in Uruguay and Paraguay.',
			es: 'Sitio para una consultora BIM y centro de capacitación Autodesk en Uruguay y Paraguay.',
		},
		summary: {
			en: 'CAD IT is an Autodesk Gold Partner that sells software, runs an accredited training center since 2009 and consults on BIM. I designed and built a site that explains all three lines of business and turns visits into quotes and enrollments.',
			es: 'CAD IT es Autodesk Gold Partner: vende software, tiene un centro de capacitación acreditado desde 2009 y hace consultoría BIM. Diseñé y desarrollé un sitio que explica las tres líneas de negocio y convierte visitas en cotizaciones e inscripciones.',
		},
		problem: {
			en: 'Three different businesses, licensing, training and consulting, had to live on one site without confusing architects, engineers and construction firms looking for just one of them.',
			es: 'Tres negocios distintos, licencias, capacitación y consultoría, tenían que convivir en un sitio sin confundir a arquitectos, ingenieros y constructoras que buscan solo uno de ellos.',
		},
		built: [
			{
				en: 'Services, training catalog with course dates and hours, workshops, brands, success stories and a news section.',
				es: 'Servicios, catálogo de capacitación con fechas y carga horaria, talleres, marcas, casos de éxito y novedades.',
			},
			{
				en: 'Clear paths to action: quote requests, course pages and a direct WhatsApp channel.',
				es: 'Caminos claros a la acción: pedido de cotización, páginas de cursos y canal directo por WhatsApp.',
			},
			{
				en: 'Offices in Montevideo and Asunción, with proof points such as partner status and years of training up front.',
				es: 'Oficinas en Montevideo y Asunción, con pruebas como el partnership y los años de capacitación bien visibles.',
			},
		],
		decisions: [
			{
				en: 'Information architecture split by intent (buy software, train, hire consulting). Each visitor reaches their path in one click instead of reading about the other two businesses.',
				es: 'Arquitectura de información separada por intención (comprar software, capacitarse, contratar consultoría). Cada visitante llega a su camino en un clic, sin leer sobre los otros dos negocios.',
			},
			{
				en: 'A static Astro site. Content-heavy pages ship almost no JavaScript, so they load fast and search engines read the full content.',
				es: 'Un sitio estático en Astro. Las páginas con mucho contenido casi no envían JavaScript, así que cargan rápido y los buscadores leen todo el contenido.',
			},
		],
		stack: ['Astro', 'Tailwind CSS', 'SEO'],
	},
	{
		slug: 'pooldior',
		name: 'Pooldior',
		href: 'https://pooldior.uy/',
		image: '/assets/projects/pooldior.webp',
		year: '2025',
		type: { en: 'Website · Design & build', es: 'Sitio web · Diseño y desarrollo' },
		role: { en: 'Design and development', es: 'Diseño y desarrollo' },
		tagline: {
			en: 'Website for a fiberglass pool maker, built around quotes on WhatsApp.',
			es: 'Sitio para un fabricante de piscinas de fibra de vidrio, pensado para cotizar por WhatsApp.',
		},
		summary: {
			en: 'Pooldior makes, installs and services fiberglass pools in Uruguay since 2014. I designed and built a site that shows the models, explains the full process and sends every interested visitor to a quote on WhatsApp.',
			es: 'Pooldior fabrica, instala y mantiene piscinas de fibra de vidrio en Uruguay desde 2014. Diseñé y desarrollé un sitio que muestra los modelos, explica todo el proceso y lleva a cada interesado a cotizar por WhatsApp.',
		},
		problem: {
			en: 'Customers buy a pool once in their life. They need to trust the company, understand the process and compare models before they ask for a price.',
			es: 'Una piscina se compra una vez en la vida. El cliente necesita confiar en la empresa, entender el proceso y comparar modelos antes de pedir precio.',
		},
		built: [
			{
				en: 'Model catalog with plans and measurements, so customers can picture each pool in their yard.',
				es: 'Catálogo de modelos con planos y medidas, para que el cliente imagine cada piscina en su terreno.',
			},
			{
				en: 'The five-step process, from advice to technical service, with warranties and reviews as proof.',
				es: 'El proceso en cinco etapas, desde el asesoramiento hasta el servicio técnico, con garantías y reseñas como respaldo.',
			},
			{
				en: 'Prefilled WhatsApp messages on every call to action, so a quote starts with the right context.',
				es: 'Mensajes de WhatsApp precargados en cada llamado a la acción, para que la cotización empiece con el contexto correcto.',
			},
		],
		decisions: [
			{
				en: 'WhatsApp as the main conversion channel, because that is how customers in Uruguay already talk to businesses. A prefilled message lowers the effort of asking for a quote compared with a long form.',
				es: 'WhatsApp como canal principal de conversión, porque es como los clientes en Uruguay ya hablan con las empresas. Un mensaje precargado hace que pedir cotización cueste menos que llenar un formulario largo.',
			},
			{
				en: 'A static Astro site with an image-led layout. Most visitors arrive on a phone, so the pages stay light and fast on mobile data.',
				es: 'Un sitio estático en Astro con un diseño guiado por imágenes. La mayoría llega desde el celular, así que las páginas se mantienen livianas y rápidas con datos móviles.',
			},
		],
		stack: ['Astro', 'Tailwind CSS', 'SEO'],
	},
	{
		slug: 'cameltrace',
		name: 'Cameltrace',
		href: 'https://cameltrace.app/',
		image: '/assets/projects/cameltrace.webp',
		year: '2024 —',
		type: {
			en: 'Product · Personal project',
			es: 'Producto · Proyecto personal',
		},
		role: {
			en: 'Creator and developer',
			es: 'Creador y desarrollador',
		},
		tagline: {
			en: 'A multi-tenant CRM with WhatsApp, email and AI built in. Used today by Agro en Punta.',
			es: 'Un CRM multi-tenant con WhatsApp, email e IA integrados. Hoy lo usa Agro en Punta.',
		},
		summary: {
			en: 'Cameltrace started in 2024 as a personal project: a CRM that keeps contacts, companies, deals, tasks, calendar, email and WhatsApp conversations in one place. Today it runs in production for Agro en Punta.',
			es: 'Cameltrace nació en 2024 como un proyecto personal: un CRM que reúne contactos, empresas, oportunidades, tareas, calendario, email y conversaciones de WhatsApp en un solo lugar. Hoy está en producción para Agro en Punta.',
		},
		problem: {
			en: 'Small commercial teams juggle contacts in spreadsheets, deals in their heads and conversations in personal WhatsApp. Nobody has the full history of a client, and every business needs different fields for its contacts.',
			es: 'Los equipos comerciales chicos manejan contactos en planillas, oportunidades de memoria y conversaciones en su WhatsApp personal. Nadie tiene la historia completa de un cliente, y cada negocio necesita campos distintos para sus contactos.',
		},
		built: [
			{
				en: 'Contacts and companies with custom fields per client, tags, a deals pipeline, tasks, a calendar and a "My day" view.',
				es: 'Contactos y empresas con campos personalizados por cliente, etiquetas, pipeline de oportunidades, tareas, calendario y una vista "Mi día".',
			},
			{
				en: 'A shared WhatsApp inbox linked by QR, plus connected email accounts, so every conversation is attached to its contact.',
				es: 'Bandeja de WhatsApp compartida que se vincula con un QR, más cuentas de email conectadas, para que cada conversación quede asociada a su contacto.',
			},
			{
				en: 'AI features to enrich contacts and search by meaning, with the model provider chosen per client.',
				es: 'Funciones de IA para enriquecer contactos y buscar por significado, con el proveedor del modelo elegido por cliente.',
			},
			{
				en: 'Roles and permissions per client, and an admin area for the platform.',
				es: 'Roles y permisos por cliente, y un área de administración de la plataforma.',
			},
		],
		decisions: [
			{
				en: 'Next.js 15 for the app, plus a small separate Node service for WhatsApp. A WhatsApp session is a connection that has to stay open, which a request-scoped route handler cannot hold.',
				es: 'Next.js 15 para la app, más un servicio Node chico y separado para WhatsApp. Una sesión de WhatsApp es una conexión que tiene que quedar abierta, y un route handler que vive lo que dura un request no puede sostenerla.',
			},
			{
				en: 'WhatsApp session credentials encrypted before they are stored in the database. A leaked database dump does not hand over the account.',
				es: 'Las credenciales de la sesión de WhatsApp se cifran antes de guardarse en la base. Si se filtra un volcado de la base, no se entrega la cuenta.',
			},
			{
				en: 'One AI interface with Anthropic, OpenAI and Gemini behind it, selected per client. Changing models is a setting, not a rewrite.',
				es: 'Una sola interfaz de IA con Anthropic, OpenAI y Gemini detrás, elegida por cliente. Cambiar de modelo es una configuración, no una reescritura.',
			},
			{
				en: 'Custom contact fields defined by templates instead of hard-coded columns. Each business shapes its own data without a code change.',
				es: 'Campos personalizados de contacto definidos por plantillas en lugar de columnas fijas. Cada negocio arma sus propios datos sin cambiar código.',
			},
			{
				en: 'Docker image built by GitHub Actions on every push to main and deployed to a VPS. Shipping is one merge.',
				es: 'Imagen Docker construida por GitHub Actions en cada push a main y desplegada en un VPS. Publicar es un merge.',
			},
		],
		stack: ['Next.js 15', 'React 19', 'TypeScript', 'MongoDB', 'Node.js', 'WhatsApp (Baileys)', 'AI providers', 'Docker'],
	},
];
