import { writeFile, mkdir } from 'node:fs/promises';

// One template keeps the two complete, crawlable language versions in sync.
export const content = {
  es: {
    file: 'index.html', otherFile: 'en.html', privacyFile: 'privacidad.html',
    title: 'Kringel IT Solutions — Arquitectura, modernización y automatización',
    description: 'Consultoría liderada por sus fundadores. Arquitectura y modernización de plataformas, mejora de procesos y automatización. De la evaluación a la implementación.',
    skip: 'Ir al contenido', home: 'Inicio de Kringel IT Solutions', navLabel: 'Navegación principal', mobileLabel: 'Navegación móvil', languageLabel: 'Seleccionar idioma', openMenu: 'Abrir menú', closeMenu: 'Cerrar menú',
    nav: ['Cómo ayudamos', 'Cómo empezar', 'Experiencia', 'Nosotros'], cta: 'Conversemos',
    heroEyebrow: 'CONSULTORÍA TECNOLÓGICA · TRATO DIRECTO CON LOS FUNDADORES',
    heroTitle: 'Que tus sistemas y procesos', heroAccent: 'acompañen tu negocio.',
    heroText: 'Ayudamos a líderes de tecnología y operaciones a modernizar plataformas, mejorar procesos y convertir decisiones en soluciones concretas.',
    heroSecondary: 'Encontrá tu punto de partida', heroNote: 'Primero entendemos el desafío. Después acordamos el alcance.',
    routeTitle: '¿Qué necesita cambiar?',
    routes: [
      {icon: 'layers', label: 'ARQUITECTURA Y MODERNIZACIÓN', title: 'Tu plataforma necesita evolucionar.', text: 'Riesgos técnicos, integraciones complejas o decisiones que tu equipo necesita destrabar.', link: 'Explorar esta línea', target: 'platform'},
      {icon: 'flow', label: 'PROCESOS Y AUTOMATIZACIÓN', title: 'Tu operación necesita un mejor flujo.', text: 'Tareas manuales, información dispersa o sistemas que no trabajan juntos.', link: 'Explorar esta línea', target: 'operations'},
    ],
    trust: [['Trabajo directo', 'con Nicolás y Martín'], ['Español e inglés', 'colaboración remota'], ['Argentina y Estonia', 'perspectivas complementarias']],
    servicesEyebrow: 'DOS LÍNEAS, UN MISMO COMPROMISO', servicesTitle: 'El problema define el camino.', servicesIntro: 'Partimos de tus sistemas, tu equipo y tus objetivos. Cada línea combina evaluación, recomendaciones y apoyo para llevarlas a la práctica.',
    services: [
      {id: 'platform', icon: 'layers', label: 'PARA LÍDERES DE TECNOLOGÍA', title: 'Arquitectura y modernización', text: 'Cuando tu plataforma se vuelve difícil de mantener o evolucionar, te ayudamos a decidir qué cambiar, en qué orden y con qué riesgos.', problems: '¿Te resulta familiar?', symptoms: ['Los cambios se vuelven lentos y arriesgados.', 'Las integraciones y la deuda técnica frenan al equipo.', 'Necesitás criterio de arquitectura para decidir cómo avanzar.'], deliverableTitle: 'Qué te llevás', deliverables: ['Evaluación de arquitectura, restricciones y riesgos.', 'Opciones y decisiones técnicas con sus ventajas y costos.', 'Un plan priorizado de modernización y acompañamiento al equipo.'], note: 'Experiencia en Java/Spring y AWS, incluyendo plataformas de pagos, facturación y recompensas.', link: 'Ver cómo empezar', target: 'backend-assessment'},
      {id: 'operations', icon: 'flow', label: 'PARA LÍDERES DE NEGOCIO Y OPERACIONES', title: 'Procesos y automatización', text: 'Cuando el trabajo depende de pasos manuales y herramientas desconectadas, identificamos dónde mejorar y qué vale la pena automatizar.', problems: '¿Te resulta familiar?', symptoms: ['La misma información se carga en varios sistemas.', 'Las planillas y los traspasos manuales consumen tiempo.', 'Querés evaluar automatización o IA con un propósito concreto.'], deliverableTitle: 'Qué te llevás', deliverables: ['Mapa del proceso actual y sus principales cuellos de botella.', 'Oportunidades de integración, automatización e IA aplicada.', 'Un plan de mejoras priorizado y apoyo a la implementación.'], note: 'Experiencia en sistemas empresariales, desarrollo con .NET y Azure, integración e IA aplicada.', link: 'Ver cómo empezar', target: 'process-assessment'},
    ],
    offersEyebrow: 'UNA FORMA CONCRETA DE EMPEZAR', offersTitle: 'Un primer paso con alcance claro.', offersIntro: 'Podés comenzar con una evaluación enfocada o sumar acompañamiento continuo a tu equipo.',
    offers: [
      {id: 'backend-assessment', label: 'EVALUACIÓN DE PLATAFORMA', title: 'Diagnóstico de modernización', timing: '2–3 semanas · alcance acordado', text: 'Revisión de arquitectura, código, datos y entrega de software para decidir qué resolver primero.', items: ['Riesgos y restricciones de la plataforma.', 'Recomendaciones con prioridades y alternativas.', 'Hoja de ruta para las siguientes etapas.']},
      {id: 'process-assessment', label: 'EVALUACIÓN DE OPERACIONES', title: 'Diagnóstico de procesos', timing: 'Duración según el proceso y su alcance', text: 'Revisión de un flujo de trabajo concreto para encontrar mejoras antes de elegir herramientas.', items: ['Mapa del proceso y los puntos de fricción.', 'Oportunidades de automatización e integración.', 'Plan de implementación por etapas.']},
      {id: 'fractional-architect', label: 'ACOMPAÑAMIENTO CONTINUO', title: 'Liderazgo técnico y ejecución', timing: 'Dedicación y objetivos acordados', text: 'Apoyo para convertir el plan en avances: decisiones de arquitectura, integración, desarrollo y guía al equipo.', items: ['Arquitecto fraccional: 1–2 días por semana.', 'Apoyo a automatizaciones e integraciones.', 'Revisiones y seguimiento del plan acordado.']},
    ],
    pricingTitle: 'Primero el desafío. Después la propuesta.', pricingText: 'Conversamos sobre tu situación y definimos alcance, entregables, plazos y honorarios antes de empezar. La implementación se acuerda según lo que necesites.',
    caseEyebrow: 'EXPERIENCIA CON UN CLIENTE · AGRICULTURA', caseTitle: 'De archivos de sensores a información consultable.', caseIntro: 'Una arquitectura diseñada para organizar históricos agrícolas, acompañada de un MVP que el cliente utiliza actualmente.', status: 'MVP en uso en el cliente',
    caseBlocks: [
      ['El desafío', 'Las lecturas de humedad del suelo y temperatura estaban repartidas en exportaciones horarias de Excel y CSV. Consultar un período requería localizar archivos, filtrar registros y calcular valores manualmente.'],
      ['Nuestro trabajo', 'Diseñamos una arquitectura para conservar los archivos, validar las lecturas y organizar un historial consultable. El trabajo está acompañado de un MVP actualmente utilizado por el cliente.'],
    ],
    flowLabel: 'LA LÓGICA DEL DISEÑO', flow: [['Archivos de sensores', 'Exportaciones de Excel y CSV'], ['Historial organizado', 'Lecturas validadas y trazables'], ['Consultas con contexto', 'Períodos, mediciones y estadísticas']],
    caseExampleLabel: 'UN EJEMPLO DE LA CONSULTA QUE CONTEMPLA EL DISEÑO', caseExample: '“¿Cuál fue la humedad máxima del suelo entre las 10 y las 15 horas?”',
    caseNote: 'Experiencia publicada con autorización del cliente. Alcance: arquitectura diseñada y MVP en uso. El diagrama técnico muestra el diseño de la solución.',
    diagramShow: 'Ver diagrama', diagramHide: 'Cerrar diagrama', diagramHint: 'Sensores y SCADA, procesamiento de datos y consultas con agentes de IA.', diagramSummary: 'Explorar la arquitectura técnica', diagramText: 'El diseño combina servicios de Azure, PostgreSQL y herramientas MCP para consultar mediciones y estadísticas calculadas con SQL.', diagramAlt: 'Arquitectura agrícola diseñada: exportaciones de sensores, almacenamiento en Azure, validación de lecturas, PostgreSQL y consultas a través de herramientas MCP.', diagramOpen: 'Abrir diagrama completo', newTab: 'se abre en otra pestaña',
    methodEyebrow: 'CÓMO TRABAJAMOS', methodTitle: 'Del contexto a la acción.', methodSteps: [['Entendemos', 'Tu negocio, el problema y qué debería mejorar.'], ['Evaluamos', 'Procesos, sistemas, riesgos y restricciones.'], ['Priorizamos', 'Opciones y un plan que tu equipo pueda ejecutar.'], ['Acompañamos', 'Decisiones e implementación según el alcance acordado.']],
    foundersEyebrow: 'LAS PERSONAS DETRÁS DE KRINGEL', foundersTitle: 'Dos perspectivas. Trabajo directo.', foundersIntro: 'Desde la primera conversación hasta las decisiones y la entrega, trabajás con los fundadores.',
    founders: [
      {name: 'Nicolás Cardozo', image: 'nicolas-cardozo.jpg', place: 'Tucumán, Argentina', role: 'Sistemas de negocio, automatización y desarrollo', bio: 'Más de 13 años entre soporte de aplicaciones e ingeniería de software, conectando análisis de procesos, sistemas empresariales, desarrollo con .NET y Azure e IA aplicada.', skills: ['.NET y Azure', 'Integración empresarial', 'IA aplicada'], linkedin: 'https://www.linkedin.com/in/nicolas-cardozo-a86ba48a/'},
      {name: 'Martín Roldan', image: 'martin-roldan.jpg', place: 'Tallinn, Estonia', role: 'Arquitectura de software y liderazgo técnico', bio: 'Más de 12 años construyendo y evolucionando productos digitales, con experiencia en plataformas Java/Spring, modernización, confiabilidad y liderazgo de equipos de ingeniería distribuidos.', skills: ['Java y Spring', 'Arquitectura de sistemas', 'Liderazgo técnico'], linkedin: 'https://www.linkedin.com/in/martinroldan-tech/'},
    ], linkedinLabel: 'Perfil en LinkedIn',
    faqEyebrow: 'ANTES DE CONVERSAR', faqTitle: 'Lo que conviene saber.',
    faq: [
      ['¿Podemos contratar solo consultoría?', 'Sí. Podemos trabajar en un diagnóstico, recomendaciones o una hoja de ruta, y también acompañar a tu equipo. El desarrollo y la implementación se acuerdan por separado cuando hacen falta.'],
      ['¿Cómo definen el precio?', 'Después de una primera conversación, definimos el alcance y preparamos una propuesta con entregables, tiempos y honorarios. No hay una tarifa publicada porque cada intervención depende del problema y las condiciones de trabajo.'],
      ['¿Trabajan con nuestros sistemas y nuestro equipo?', 'Sí. Evaluamos las herramientas, integraciones y restricciones existentes. Podemos trabajar junto a tu equipo técnico u operativo y apoyar el desarrollo de nuevas soluciones cuando el alcance lo requiera.'],
      ['¿En qué idiomas y mercados trabajan?', 'Trabajamos en español e inglés, de forma remota desde Argentina y Estonia. Nos orientamos a clientes en Latinoamérica, Estados Unidos y España; la coordinación y los horarios se acuerdan en cada proyecto.'],
      ['¿Qué pasa después del primer contacto?', 'Revisamos tu consulta y coordinamos una conversación para entender el desafío y evaluar si podemos ayudarte. A partir de eso, proponemos un alcance y los siguientes pasos.'],
    ],
    contactEyebrow: 'EL PRIMER PASO ES CONVERSAR', contactTitle: 'Contanos qué necesita cambiar.', contactText: 'Tu plataforma, tus procesos o una decisión que no puede seguir esperando. Empecemos por entender el problema.', emailLabel: 'Escribinos por correo', emailSubject: 'Conversemos sobre un proyecto — Kringel', contactHelp: 'Incluí el problema, cómo lo resuelven hoy y qué les gustaría mejorar. Coordinamos una conversación por correo.', mailHint: 'El botón abre tu aplicación de correo. También podés copiar la dirección.', copy: 'Copiar correo', copied: 'Correo copiado', copyError: 'No se pudo copiar. Seleccioná la dirección de correo.', bookingLabel: 'Agendar una conversación', bookingHint: 'También podés elegir un horario en nuestra agenda.',
    footerLine: 'Decisiones claras. Avances concretos.', footerPrivacy: 'Privacidad', footerLocation: 'Colaboración remota desde Argentina y Estonia.', legalA: 'Kringel IT Solutions es una marca operada por YungaSafe OÜ', legalB: 'Código de registro 17448791 · Tallinn, Estonia',
    privacyTitle: 'Privacidad y contacto', privacyIntro: 'Información sobre esta web y los canales que utilizás para contactarnos.', privacyBlocks: [
      ['Quién es responsable de tus datos', ['El responsable del tratamiento de los datos personales que recibimos a través de este sitio es YungaSafe OÜ, sociedad inscrita en el Registro Mercantil de Estonia con el código 17448791 y sede en Tallinn, Estonia. Sus datos registrales pueden consultarse en {{ARI}}. Kringel IT Solutions es una marca comercial operada por YungaSafe OÜ.', 'Contacto: {{MAIL}}']],
      ['Contacto por correo', 'Los enlaces de contacto abren tu aplicación de correo. Este sitio no envía un formulario ni guarda tu mensaje. Si nos escribís, recibimos los datos que incluyas para responder la consulta y coordinar la conversación. Evitá enviar credenciales o información confidencial en el primer contacto.'],
      ['Servicios y enlaces externos', 'La tipografía se aloja en este sitio. Las fotos y los diagramas también se sirven desde aquí. Si abrís LinkedIn, se aplican las condiciones y políticas de ese proveedor. El alojamiento puede procesar datos técnicos de conexión para servir y proteger la web.'],
      ['Medición y almacenamiento', 'Usamos Vercel Web Analytics para conocer de forma agregada cuántas visitas recibe el sitio: páginas vistas, sitio de origen, país y tipo de dispositivo. Esta medición no usa cookies ni almacenamiento local del navegador; Vercel procesa datos técnicos de la conexión para generar las estadísticas. No incorporamos analítica de marketing ni cookies de seguimiento. El idioma se identifica por la dirección de la página.'],
      ['Proveedores y transferencias internacionales', ['Dos proveedores tratan datos por cuenta nuestra: Vercel Inc., que aloja la web y presta Vercel Web Analytics, y Hostinger, que presta el servicio de correo de info@kringelsolutions.com.', 'Vercel Inc. tiene sede en Estados Unidos, por lo que algunos datos técnicos de la conexión pueden tratarse fuera del Espacio Económico Europeo. Esas transferencias se amparan en las garantías de su acuerdo de tratamiento de datos, como las cláusulas contractuales tipo aprobadas por la Comisión Europea o el Marco de Privacidad de Datos UE-EE. UU.']],
      ['Conservación', 'Conservamos los correos que nos enviás mientras sean necesarios para responder tu consulta y dar seguimiento a la conversación. Si se inicia una relación comercial, los conservamos durante los plazos que exijan las obligaciones legales y contractuales aplicables. Cuando dejan de ser necesarios, los eliminamos.'],
      ['Tus derechos', ['Usamos los datos que nos enviás para responder tu consulta y, si corresponde, preparar una propuesta. Lo hacemos a partir de tu solicitud y de nuestro interés legítimo en atender los contactos que recibimos.', 'Podés pedirnos acceso a tus datos, su rectificación o eliminación, la limitación de su uso, oponerte al tratamiento o solicitar su portabilidad, escribiendo a {{MAIL}}.', 'Si considerás que el tratamiento no cumple la normativa, podés presentar una reclamación ante la Inspección de Protección de Datos de Estonia (Andmekaitse Inspektsioon, {{AKI}}) o ante la autoridad de protección de datos de tu país.']],
    ], back: 'Volver al inicio',
  },
  en: {
    file: 'en.html', otherFile: 'index.html', privacyFile: 'privacy.html',
    title: 'Kringel IT Solutions — Architecture, modernization & automation',
    description: 'Founder-led consulting for technology and operations leaders. Platform architecture and modernization, process improvement and automation. From assessment to implementation.',
    skip: 'Skip to content', home: 'Kringel IT Solutions home', navLabel: 'Primary navigation', mobileLabel: 'Mobile navigation', languageLabel: 'Choose language', openMenu: 'Open menu', closeMenu: 'Close menu',
    nav: ['How we help', 'Ways to start', 'Our experience', 'About us'], cta: 'Let’s talk',
    heroEyebrow: 'TECHNOLOGY CONSULTING · WORK DIRECTLY WITH THE FOUNDERS',
    heroTitle: 'Make your systems and processes', heroAccent: 'work for your business.',
    heroText: 'We help technology and operations leaders modernize platforms, improve workflows, and turn decisions into practical solutions.',
    heroSecondary: 'Find your starting point', heroNote: 'First, we understand the challenge. Then, we agree on the scope.',
    routeTitle: 'What needs to change?',
    routes: [
      {icon: 'layers', label: 'ARCHITECTURE & MODERNIZATION', title: 'Your platform needs to evolve.', text: 'Technical risks, complex integrations, or decisions your team needs to move forward.', link: 'Explore this practice', target: 'platform'},
      {icon: 'flow', label: 'PROCESSES & AUTOMATION', title: 'Your operations need a better flow.', text: 'Manual tasks, scattered information, or systems that don’t work together.', link: 'Explore this practice', target: 'operations'},
    ],
    trust: [['Direct collaboration', 'with Nicolás and Martín'], ['Spanish and English', 'remote collaboration'], ['Argentina and Estonia', 'complementary perspectives']],
    servicesEyebrow: 'TWO PRACTICES, ONE COMMITMENT', servicesTitle: 'The problem shapes the approach.', servicesIntro: 'We start with your systems, your team, and your goals. Both practices combine assessment, recommendations, and support to put them into action.',
    services: [
      {id: 'platform', icon: 'layers', label: 'FOR TECHNOLOGY LEADERS', title: 'Architecture & modernization', text: 'When your platform becomes hard to maintain or evolve, we help you decide what to change, in what order, and with which risks.', problems: 'Does this sound familiar?', symptoms: ['Changes are becoming slow and risky.', 'Integrations and technical debt hold your team back.', 'You need architectural judgment to decide how to move forward.'], deliverableTitle: 'What you take away', deliverables: ['An assessment of architecture, constraints, and risks.', 'Technical options and decisions with benefits and costs explained.', 'A prioritized modernization plan and guidance for your team.'], note: 'Experience with Java/Spring and AWS, including platforms handling payments, billing, and rewards.', link: 'See how to start', target: 'backend-assessment'},
      {id: 'operations', icon: 'flow', label: 'FOR BUSINESS & OPERATIONS LEADERS', title: 'Processes & automation', text: 'When work relies on manual steps and disconnected tools, we identify where to improve and what is worth automating.', problems: 'Does this sound familiar?', symptoms: ['The same information is entered into multiple systems.', 'Spreadsheets and manual handoffs consume time.', 'You want to assess automation or AI for a concrete purpose.'], deliverableTitle: 'What you take away', deliverables: ['A map of the current process and its main bottlenecks.', 'Opportunities for integration, automation, and applied AI.', 'A prioritized improvement plan and implementation support.'], note: 'Experience with enterprise systems, .NET and Azure development, integration, and applied AI.', link: 'See how to start', target: 'process-assessment'},
    ],
    offersEyebrow: 'A CONCRETE WAY TO BEGIN', offersTitle: 'A first step with a clear scope.', offersIntro: 'Start with a focused assessment or bring ongoing guidance into your team.',
    offers: [
      {id: 'backend-assessment', label: 'PLATFORM ASSESSMENT', title: 'Backend Modernization Assessment', timing: '2–3 weeks · agreed scope', text: 'A review of architecture, code, data, and software delivery to decide what to address first.', items: ['Platform risks and constraints.', 'Prioritized recommendations and alternatives.', 'A roadmap for the next stages.']},
      {id: 'process-assessment', label: 'OPERATIONS ASSESSMENT', title: 'Business Process Assessment', timing: 'Duration based on the process and scope', text: 'A review of a specific workflow to identify improvements before choosing tools.', items: ['A process map and its friction points.', 'Automation and integration opportunities.', 'A phased implementation plan.']},
      {id: 'fractional-architect', label: 'ONGOING SUPPORT', title: 'Technical leadership & delivery', timing: 'Agreed commitment and objectives', text: 'Support to turn the plan into progress: architecture decisions, integration, development, and guidance for your team.', items: ['Fractional architect: 1–2 days per week.', 'Support for automations and integrations.', 'Reviews and follow-up on the agreed plan.']},
    ],
    pricingTitle: 'First the challenge. Then the proposal.', pricingText: 'We discuss your situation and agree on scope, deliverables, timing, and fees before starting. Implementation is scoped around what you need.',
    caseEyebrow: 'CLIENT EXPERIENCE · AGRICULTURE', caseTitle: 'From sensor files to queryable information.', caseIntro: 'An architecture designed to organize agricultural history, accompanied by an MVP the client currently uses.', status: 'MVP in use by the client',
    caseBlocks: [
      ['The challenge', 'Soil-moisture and temperature readings were spread across hourly Excel and CSV exports. Answering a question about a time window required finding files, filtering records, and calculating values manually.'],
      ['Our work', 'We designed an architecture to preserve files, validate readings, and organize a queryable history. The work is accompanied by an MVP currently used by the client.'],
    ],
    flowLabel: 'THE LOGIC BEHIND THE DESIGN', flow: [['Sensor files', 'Excel and CSV exports'], ['Organized history', 'Validated, traceable readings'], ['Contextual queries', 'Time windows, readings, and statistics']],
    caseExampleLabel: 'AN EXAMPLE QUERY ADDRESSED BY THE DESIGN', caseExample: '“What was the highest soil-moisture reading between 10 a.m. and 3 p.m.?”',
    caseNote: 'Published with the client’s permission. Scope: architecture designed and MVP in use. The technical diagram shows the solution design.',
    diagramShow: 'Show diagram', diagramHide: 'Close diagram', diagramHint: 'Sensors and SCADA, data processing, and queries with AI agents.', diagramSummary: 'Explore the technical architecture', diagramText: 'The design combines Azure services, PostgreSQL, and MCP tools to retrieve readings and statistics calculated with SQL.', diagramAlt: 'Designed agricultural architecture: sensor exports, Azure storage, reading validation, PostgreSQL, and queries through MCP tools.', diagramOpen: 'Open the full diagram', newTab: 'opens in a new tab',
    methodEyebrow: 'HOW WE WORK', methodTitle: 'From context to action.', methodSteps: [['Understand', 'Your business, the problem, and what should improve.'], ['Assess', 'Processes, systems, risks, and constraints.'], ['Prioritize', 'Options and a plan your team can execute.'], ['Support', 'Decisions and implementation within the agreed scope.']],
    foundersEyebrow: 'THE PEOPLE BEHIND KRINGEL', foundersTitle: 'Two perspectives. Direct collaboration.', foundersIntro: 'From the first conversation through decisions and delivery, you work with the founders.',
    founders: [
      {name: 'Nicolás Cardozo', image: 'nicolas-cardozo.jpg', place: 'Tucumán, Argentina', role: 'Business systems, automation & development', bio: 'More than 13 years across application support and software engineering, connecting business process analysis, enterprise systems, .NET and Azure development, and applied AI.', skills: ['.NET & Azure', 'Enterprise integration', 'Applied AI'], linkedin: 'https://www.linkedin.com/in/nicolas-cardozo-a86ba48a/'},
      {name: 'Martín Roldan', image: 'martin-roldan.jpg', place: 'Tallinn, Estonia', role: 'Software architecture & technical leadership', bio: 'More than 12 years building and evolving digital products, with experience in Java/Spring platforms, modernization, reliability, and leadership of distributed engineering teams.', skills: ['Java & Spring', 'System architecture', 'Technical leadership'], linkedin: 'https://www.linkedin.com/in/martinroldan-tech/'},
    ], linkedinLabel: 'LinkedIn profile',
    faqEyebrow: 'BEFORE WE TALK', faqTitle: 'A few things to know.',
    faq: [
      ['Can we engage you for consulting only?', 'Yes. An engagement can focus on an assessment, recommendations, or a roadmap. We can also guide your team. Development and implementation are scoped separately when needed.'],
      ['How do you set the price?', 'After an initial conversation, we define the scope and prepare a proposal with deliverables, timing, and fees. We do not publish a standard rate because each engagement depends on the problem and working conditions.'],
      ['Can you work with our systems and team?', 'Yes. We assess existing tools, integrations, and constraints. We can collaborate with your engineering or operations team and support new development when the scope calls for it.'],
      ['Which languages and markets do you work in?', 'We work in Spanish and English, remotely from Argentina and Estonia. We focus on clients in Latin America, the United States, and Spain; schedules and coordination are agreed for each project.'],
      ['What happens after the first contact?', 'We review your inquiry and arrange a conversation to understand the challenge and explore whether we can help. From there, we propose a scope and next steps.'],
    ],
    contactEyebrow: 'THE FIRST STEP IS A CONVERSATION', contactTitle: 'Tell us what needs to change.', contactText: 'Your platform, your processes, or a decision that can’t keep waiting. Let’s start by understanding the problem.', emailLabel: 'Email us', emailSubject: 'Let’s discuss a project — Kringel', contactHelp: 'Include the problem, how you handle it today, and what you would like to improve. We’ll arrange a conversation by email.', mailHint: 'The button opens your email app. You can also copy the address.', copy: 'Copy email', copied: 'Email copied', copyError: 'Could not copy. Please select the email address.', bookingLabel: 'Schedule a conversation', bookingHint: 'You can also choose a time on our calendar.',
    footerLine: 'Clear decisions. Practical progress.', footerPrivacy: 'Privacy', footerLocation: 'Remote collaboration from Argentina and Estonia.', legalA: 'Kringel IT Solutions is a brand operated by YungaSafe OÜ', legalB: 'Registry code 17448791 · Tallinn, Estonia',
    privacyTitle: 'Privacy and contact', privacyIntro: 'Information about this website and the channels you use to contact us.', privacyBlocks: [
      ['Who is responsible for your data', ['The controller of the personal data we receive through this website is YungaSafe OÜ, a private limited company registered in the Estonian Commercial Register under registry code 17448791, with its seat in Tallinn, Estonia. Its registry details are available at {{ARI}}. Kringel IT Solutions is a trade name operated by YungaSafe OÜ.', 'Contact: {{MAIL}}']],
      ['Email contact', 'Contact links open your email app. This website does not submit a form or store your message. If you email us, we receive the information you include to respond to your inquiry and arrange a conversation. Please avoid sharing credentials or confidential information in your first message.'],
      ['External services and links', 'Typography is hosted on this website. Photos and diagrams are served from here too. If you open LinkedIn, that provider’s terms and privacy policy apply. Hosting may process technical connection data to serve and protect the website.'],
      ['Measurement and storage', 'We use Vercel Web Analytics to see aggregate visit statistics: pages viewed, referring site, country, and device type. This measurement uses no cookies or browser local storage; Vercel processes technical connection data to produce the statistics. We do not use marketing analytics or tracking cookies. The language is identified by the page address.'],
      ['Service providers and international transfers', ['Two providers process data on our behalf: Vercel Inc., which hosts the website and provides Vercel Web Analytics, and Hostinger, which provides the email service for info@kringelsolutions.com.', 'Vercel Inc. is based in the United States, so some technical connection data may be processed outside the European Economic Area. These transfers rely on the safeguards in its data processing agreement, such as the standard contractual clauses approved by the European Commission or the EU-US Data Privacy Framework.']],
      ['Retention', 'We keep the emails you send us for as long as needed to answer your enquiry and follow up on the conversation. If a business relationship begins, we keep them for the periods required by applicable legal and contractual obligations. When they are no longer needed, we delete them.'],
      ['Your rights', ['We use the data you send us to answer your enquiry and, where relevant, to prepare a proposal. We do so at your request and on the basis of our legitimate interest in responding to the enquiries we receive.', 'You can ask us for access to your data, its correction or deletion, restriction of its use, object to its processing or request its portability by writing to {{MAIL}}.', 'If you believe the processing does not comply with data protection law, you can lodge a complaint with the Estonian Data Protection Inspectorate (Andmekaitse Inspektsioon, {{AKI}}) or with the data protection authority in your country.']],
    ], back: 'Back to home',
  },
};

const origin = 'https://kringelsolutions.com';
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const list = items => `<ul class="check-list">${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`;
const symbols = `<svg class="svg-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
<symbol id="mark" viewBox="0 0 48 48"><path d="M24 24C13 9 4 11 5 23c1 13 15 16 19 1Zm0 0C35 9 44 11 43 23c-1 13-15 16-19 1Z" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M24 24c-7 16-1 23 7 17 9-7 7-19-7-17Zm0 0C17 8 23 1 31 7c9 7 7 19-7 17Z" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></symbol>
<symbol id="layers" viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></symbol>
<symbol id="flow" viewBox="0 0 24 24"><rect x="2" y="3" width="7" height="6" rx="1.5"/><rect x="15" y="15" width="7" height="6" rx="1.5"/><path d="M9 6h6a3 3 0 0 1 3 3v6M15 18H9a3 3 0 0 1-3-3V9"/></symbol>
<symbol id="mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></symbol>
<symbol id="plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
</defs></svg>`;
const brand = (c, home = '#home') => `<a class="brand" href="${home}" aria-label="${c.home}"><svg class="brand-mark" aria-hidden="true"><use href="#mark"/></svg><span>kringel<span class="brand-sub">IT SOLUTIONS</span></span></a>`;

function head(c, lang, privacy = false) {
  const url = `${origin}/${privacy ? c.privacyFile : lang === 'es' ? '' : c.file}`;
  const pageTitle = privacy ? `${c.privacyTitle} — Kringel IT Solutions` : c.title;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0b1d3a"><meta name="color-scheme" content="light">
<title>${escape(pageTitle)}</title><meta name="description" content="${escape(privacy ? c.privacyIntro : c.description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es" href="${origin}/${privacy ? 'privacidad.html' : ''}">
<link rel="alternate" hreflang="en" href="${origin}/${privacy ? 'privacy.html' : 'en.html'}">
<link rel="alternate" hreflang="x-default" href="${origin}/${privacy ? 'privacidad.html' : ''}">
<meta property="og:type" content="website"><meta property="og:title" content="${escape(pageTitle)}">
<meta property="og:description" content="${escape(c.description)}"><meta property="og:url" content="${url}">
<meta property="og:locale" content="${lang === 'es' ? 'es_AR' : 'en_US'}"><meta property="og:locale:alternate" content="${lang === 'es' ? 'en_US' : 'es_AR'}">
<meta property="og:image" content="${origin}/social-card.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Kringel IT Solutions — Architecture, modernization &amp; automation">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${origin}/social-card.png">
<link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="preload" href="assets/inter-tight-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="styles.css"><script src="main.js" defer></script>${privacy ? '' : '<script src="flow.js" defer></script>'}<script src="/_vercel/insights/script.js" defer></script>${privacy ? '' : organization(c)}
</head>`;
}

// Structured data is a non-executable data block, so it stays compatible with a CSP that forbids inline scripts.
function organization(c) {
  const data = {
    '@context': 'https://schema.org', '@type': 'Organization',
    name: 'Kringel IT Solutions', legalName: 'YungaSafe OÜ', url: `${origin}/`, email: 'info@kringelsolutions.com', description: c.description,
    identifier: {'@type': 'PropertyValue', propertyID: 'Estonian Commercial Register code', value: '17448791'},
    address: {'@type': 'PostalAddress', addressLocality: 'Tallinn', addressCountry: 'EE'},
    founder: c.founders.map(f => ({'@type': 'Person', name: f.name, sameAs: f.linkedin})),
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`;
}

function language(c, lang, privacy = false) {
  return `<nav class="language-switch" aria-label="${c.languageLabel}"><a href="${privacy ? 'privacidad.html' : 'index.html'}" lang="es" hreflang="es" ${lang === 'es' ? 'aria-current="page"' : ''}>ES<span class="sr-only"> — Español</span></a><span aria-hidden="true">/</span><a href="${privacy ? 'privacy.html' : 'en.html'}" lang="en" hreflang="en" ${lang === 'en' ? 'aria-current="page"' : ''}>EN<span class="sr-only"> — English</span></a></nav>`;
}

function footer(c, base = '') {
  return `<footer class="site-footer container">${brand(c, base + c.file)}<div><p>${c.footerLine}</p><p class="footer-location">${c.footerLocation}</p></div><div class="footer-links"><a href="mailto:info@kringelsolutions.com">info@kringelsolutions.com</a><a href="${base}${c.privacyFile}">${c.footerPrivacy}</a></div><div class="footer-bottom"><p class="footer-legal"><span>${c.legalA}</span> <span class="footer-legal-sep" aria-hidden="true">·</span> <span>${c.legalB}</span></p><span>© 2026 YungaSafe OÜ</span></div></footer>`;
}

function page(c, lang) {
  const anchors = ['expertise', 'engagements', 'case-study', 'about'];
  const links = c.nav.map((text, i) => `<a href="#${anchors[i]}">${text}</a>`).join('');
  return `${head(c, lang)}
<body><div class="atmo" aria-hidden="true"><canvas id="bg" width="96" height="60" hidden></canvas></div><a class="skip-link" href="#main">${c.skip}</a>${symbols}
<header class="nav container">${brand(c)}<nav class="nav-links" aria-label="${c.navLabel}">${links}</nav><div class="nav-actions">${language(c, lang)}<a class="button button-dark nav-cta" href="#contact">${c.cta}</a><button class="nav-burger" type="button" aria-label="${c.openMenu}" aria-expanded="false" aria-controls="mobile-menu" data-open-label="${c.openMenu}" data-close-label="${c.closeMenu}"><span></span><span></span></button></div><nav class="mobile-menu" id="mobile-menu" aria-label="${c.mobileLabel}" hidden>${links}<a class="button button-dark" href="#contact">${c.cta}</a></nav></header>
<main id="main">
<section class="hero" id="home" aria-labelledby="hero-title"><div class="hero-inner container"><div class="hero-copy"><p class="eyebrow">${c.heroEyebrow}</p><h1 id="hero-title">${c.heroTitle}<br><span>${c.heroAccent}</span></h1><p class="hero-intro">${c.heroText}</p><div class="hero-actions"><a class="button button-dark" href="#contact">${c.cta}</a><a class="text-link" href="#engagements">${c.heroSecondary}</a></div><p class="hero-note">${c.heroNote}</p></div><aside class="route-panel" aria-labelledby="route-title"><p class="route-panel-title" id="route-title">${c.routeTitle}</p>${c.routes.map(r => `<article class="route">${icon(r.icon)}<p class="route-label">${r.label}</p><h2>${r.title}</h2><p>${r.text}</p><a class="text-link" href="#${r.target}">${r.link}</a></article>`).join('')}</aside></div></section>
<div class="trust-strip"><div class="container trust-inner">${c.trust.map(([a,b])=>`<p><strong>${a}</strong><span>${b}</span></p>`).join('')}</div></div>
<section class="section container" id="expertise" aria-labelledby="services-title"><div class="section-heading"><p class="eyebrow">${c.servicesEyebrow}</p><h2 id="services-title">${c.servicesTitle}</h2><p>${c.servicesIntro}</p></div><div class="service-grid">${c.services.map(s=>`<article class="service-card" id="${s.id}"><div class="service-top">${icon(s.icon)}<p class="eyebrow">${s.label}</p></div><h3>${s.title}</h3><p class="service-intro">${s.text}</p><h4>${s.problems}</h4>${list(s.symptoms)}<div class="deliverables"><h4>${s.deliverableTitle}</h4>${list(s.deliverables)}</div><p class="service-note">${s.note}</p><a class="text-link" href="#${s.target}">${s.link}</a></article>`).join('')}</div></section>
<section class="offers-section section" id="engagements" aria-labelledby="offers-title"><div class="container"><div class="section-heading"><p class="eyebrow">${c.offersEyebrow}</p><h2 id="offers-title">${c.offersTitle}</h2><p>${c.offersIntro}</p></div><div class="offer-grid">${c.offers.map(o=>`<article class="offer-card" id="${o.id}"><p class="eyebrow">${o.label}</p><h3>${o.title}</h3><p class="offer-timing">${o.timing}</p><p>${o.text}</p>${list(o.items)}<a class="text-link" href="#contact">${c.cta}</a></article>`).join('')}</div><div class="pricing-note"><div><h3>${c.pricingTitle}</h3><p>${c.pricingText}</p></div><a class="button button-dark" href="#contact">${c.cta}</a></div></div></section>
<section class="case-section section" id="case-study" aria-labelledby="case-title"><div class="container"><div class="case-heading"><div><p class="eyebrow">${c.caseEyebrow}</p><h2 id="case-title">${c.caseTitle}</h2></div><div><p class="status-label">${c.status}</p><p class="case-intro">${c.caseIntro}</p></div></div><div class="case-story">${c.caseBlocks.map(([title,text])=>`<article><h3>${title}</h3><p>${text}</p></article>`).join('')}</div><div class="case-flow"><p class="eyebrow">${c.flowLabel}</p><ol>${c.flow.map(([title,text])=>`<li><strong>${title}</strong><span>${text}</span></li>`).join('')}</ol></div><div class="case-example"><p class="eyebrow">${c.caseExampleLabel}</p><blockquote>${c.caseExample}</blockquote></div><details class="technical-details" id="architecture-details"><summary><span class="diagram-symbol">${icon('layers')}</span><span class="diagram-copy"><strong>${c.diagramSummary}</strong><span>${c.diagramHint}</span></span><span class="diagram-toggle"><span class="diagram-show">${c.diagramShow}</span><span class="diagram-hide">${c.diagramHide}</span>${icon('plus')}</span></summary><div><p>${c.diagramText}</p><a class="text-link" href="assets/agricultural-data-architecture.svg" target="_blank" rel="noopener noreferrer">${c.diagramOpen}<span class="sr-only"> (${c.newTab})</span></a><a class="architecture-preview" href="assets/agricultural-data-architecture.svg" target="_blank" rel="noopener noreferrer" aria-label="${c.diagramOpen} (${c.newTab})"><img src="assets/agricultural-data-architecture.svg" width="1600" height="1288" loading="lazy" decoding="async" alt="${c.diagramAlt}"></a></div></details><p class="case-note">${c.caseNote}</p></div></section>
<section class="section container method-section" id="approach" aria-labelledby="method-title"><div class="section-heading"><p class="eyebrow">${c.methodEyebrow}</p><h2 id="method-title">${c.methodTitle}</h2></div><div class="method-grid">${c.methodSteps.map(([title,text])=>`<article><h3>${title}</h3><p>${text}</p></article>`).join('')}</div></section>
<section class="founders-section section" id="about" aria-labelledby="founders-title"><div class="container"><div class="section-heading"><p class="eyebrow">${c.foundersEyebrow}</p><h2 id="founders-title">${c.foundersTitle}</h2><p>${c.foundersIntro}</p></div><div class="founder-grid">${c.founders.map(f=>`<article class="founder"><div class="founder-top"><img src="assets/${f.image}" width="112" height="112" loading="lazy" decoding="async" alt="${f.name}"><p>${f.place}</p></div><h3>${f.name}</h3><p class="founder-role">${f.role}</p><p>${f.bio}</p><ul class="skill-tags" aria-label="${f.name}">${f.skills.map(s=>`<li>${s}</li>`).join('')}</ul><a class="text-link" href="${f.linkedin}" target="_blank" rel="noopener noreferrer">${c.linkedinLabel}<span class="sr-only">: ${f.name} (${c.newTab})</span></a></article>`).join('')}</div></div></section>
<section class="faq-section section container" aria-labelledby="faq-title"><div><p class="eyebrow">${c.faqEyebrow}</p><h2 id="faq-title">${c.faqTitle}</h2></div><div class="faq-list">${c.faq.map(([q,a],i)=>`<details ${i===0?'open':''}><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div></section>
<section class="contact-section container" id="contact" aria-labelledby="contact-title"><div class="contact-panel"><div class="contact-copy"><p class="eyebrow">${c.contactEyebrow}</p><h2 id="contact-title">${c.contactTitle}</h2><p>${c.contactText}</p><a class="button button-mint" href="mailto:info@kringelsolutions.com?subject=${encodeURIComponent(c.emailSubject)}">${icon('mail')}${c.emailLabel}</a><p class="mail-hint">${c.mailHint}</p></div><div class="contact-address"><a class="email-address" href="mailto:info@kringelsolutions.com">info@kringelsolutions.com</a><button class="copy-email" type="button" hidden data-copy-label="${c.copy}" data-copied-label="${c.copied}" data-error-label="${c.copyError}">${c.copy}</button><p class="copy-status sr-only" aria-live="polite"></p><p>${c.contactHelp}</p><div class="booking-option" hidden><a class="text-link" data-booking>${c.bookingLabel}</a><p>${c.bookingHint}</p></div></div></div></section>
</main>${footer(c)}</body></html>`;
}

function fill(c, t) {
  const ext = (href, label) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}<span class="sr-only"> (${c.newTab})</span></a>`;
  return t.replace('{{ARI}}', ext('https://ariregister.rik.ee/eng/company/17448791', 'ariregister.rik.ee')).replace('{{AKI}}', ext('https://www.aki.ee', 'www.aki.ee')).replaceAll('{{MAIL}}', '<a href="mailto:info@kringelsolutions.com">info@kringelsolutions.com</a>');
}

function privacy(c, lang) {
  return `${head(c,lang,true)}<body>${symbols}<header class="privacy-nav container">${brand(c,c.file)}${language(c,lang,true)}</header><main class="privacy-content container"><a class="text-link" href="${c.file}">${c.back}</a><h1>${c.privacyTitle}</h1><p class="privacy-intro">${c.privacyIntro}</p>${c.privacyBlocks.map(([title,text])=>`<section><h2>${title}</h2>${[].concat(text).map(t=>`<p>${fill(c,t)}</p>`).join('')}</section>`).join('')}</main>${footer(c)}</body></html>`;
}

// Vercel serves this page for any missing path, so every reference is absolute.
function notFound() {
  const {es, en} = content;
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0b1d3a"><meta name="color-scheme" content="light"><meta name="robots" content="noindex">
<title>Página no encontrada · Page not found — Kringel IT Solutions</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/styles.css">
</head><body>${symbols}<header class="privacy-nav container">${brand(es, '/')}</header><main class="privacy-content container"><h1>Página no encontrada</h1><p class="privacy-intro">La dirección que abriste no existe o cambió.</p><p><a class="text-link" href="/">Ir al inicio</a></p><section lang="en"><h2>Page not found</h2><p>The address you opened does not exist or has moved.</p><p><a class="text-link" href="/en.html">Go to the English home page</a></p></section></main>${footer(es, '/')}</body></html>`;
}

const pages = [['', 'privacidad.html', 'es'], ['en.html', 'privacy.html', 'en']];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[0, 1].flatMap(kind => pages.map(page => `  <url><loc>${origin}/${page[kind]}</loc>${pages.map(alt => `<xhtml:link rel="alternate" hreflang="${alt[2]}" href="${origin}/${alt[kind]}"/>`).join('')}</url>`)).join('\n')}
</urlset>
`;
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
// RFC 9116: renew Expires before it passes; verify.mjs fails when fewer than 30 days remain.
const securityTxt = `Contact: mailto:info@kringelsolutions.com\nExpires: 2027-12-09T00:00:00Z\nPreferred-Languages: es, en\nCanonical: ${origin}/.well-known/security.txt\n`;

await mkdir(new URL('./dist/.well-known/', import.meta.url), {recursive:true});
for (const [lang,c] of Object.entries(content)) {
  await writeFile(new URL(`./dist/${c.file}`,import.meta.url),page(c,lang));
  await writeFile(new URL(`./dist/${c.privacyFile}`,import.meta.url),privacy(c,lang));
}
await writeFile(new URL('./dist/404.html',import.meta.url),notFound());
await writeFile(new URL('./dist/sitemap.xml',import.meta.url),sitemap);
await writeFile(new URL('./dist/robots.txt',import.meta.url),robots);
await writeFile(new URL('./dist/.well-known/security.txt',import.meta.url),securityTxt);
console.log('Generated Spanish and English landing and privacy pages, 404 page, sitemap, robots.txt, and security.txt.');
