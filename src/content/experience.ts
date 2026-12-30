import type { Job } from './types';

/** Current jobs first, with the technical lead role on top; then the most recent. */
export const experience: readonly Job[] = [
  {
    id: 'zonitel',
    company: 'Zonitel',
    url: 'https://zonitel.com/',
    role: {
      en: 'Technical Lead and Senior Software Developer',
      es: 'Líder técnico y desarrollador sénior',
    },
    start: '2020-11',
    note: {
      en: 'Full-time until November 2024, part-time since.',
      es: 'A tiempo completo hasta noviembre de 2024; desde entonces, a tiempo parcial.',
    },
    summary: {
      en: 'I lead the technical development of a multi-tenant cloud PBX and customer engagement platform, built largely from scratch.',
      es: 'Lidero el desarrollo técnico de una plataforma multi-tenant de PBX en la nube y comunicación con clientes, construida en gran parte desde cero.',
    },
    figures: [
      {
        value: { en: '200+', es: '+200' },
        label: { en: 'tenants', es: 'organizaciones' },
      },
      {
        value: { en: '2,000+', es: '+2,000' },
        label: { en: 'users', es: 'usuarios' },
      },
      {
        value: { en: '~10,000', es: '~10,000' },
        label: { en: 'calls a day', es: 'llamadas al día' },
      },
      {
        value: { en: '2,700', es: '2,700' },
        label: { en: 'phone numbers', es: 'números de teléfono' },
      },
    ],
    highlights: [
      {
        en: 'Define the technical roadmap, architecture standards and development practices.',
        es: 'Defino la hoja de ruta técnica, los estándares de arquitectura y las prácticas de desarrollo.',
      },
      {
        en: 'Mentor engineers, review code and resolve complex production incidents.',
        es: 'Soy mentor de los ingenieros, reviso código y resuelvo incidentes complejos en producción.',
      },
      {
        en: 'Develop full-stack applications, microservices, REST APIs and real-time messaging systems.',
        es: 'Desarrollo aplicaciones full-stack, microservicios, API REST y sistemas de mensajería en tiempo real.',
      },
      {
        en: 'Integrated Stripe and Elavon Converge for automated billing, and protected payments with database transactions, concurrency controls and idempotent workflows.',
        es: 'Integré Stripe y Elavon Converge para la facturación automatizada, y protegí los pagos con transacciones de base de datos, control de concurrencia y flujos idempotentes.',
      },
      {
        en: 'Design, deploy and maintain AWS infrastructure: networking, security, storage, computing and serverless.',
        es: 'Diseño, despliego y mantengo infraestructura en AWS: redes, seguridad, almacenamiento, cómputo y serverless.',
      },
      {
        en: 'Integrated WhatsApp, Facebook, Instagram, CRM platforms, calendars and healthcare management systems, and developed AI voice and chat agents and workflow automation.',
        es: 'Integré WhatsApp, Facebook, Instagram, CRM, calendarios y sistemas de gestión médica, automaticé procesos y desarrollé agentes de voz y chat con IA.',
      },
    ],
    stack: [
      'PHP',
      'Symfony',
      'Python',
      'FastAPI',
      'Go',
      'Node.js',
      'Angular',
      'React',
      'PostgreSQL',
      'Stripe',
      'Elavon Converge',
      'AWS',
    ],
  },
  {
    id: 'sway',
    company: 'Sway Power Consulting',
    url: 'https://www.swaypc.com/',
    role: {
      en: 'Senior Software Developer',
      es: 'Desarrollador sénior',
    },
    location: 'Miami, FL',
    start: '2024-11',
    summary: {
      en: 'I develop and maintain a multi-tenant telecom platform and a medical CRM: backend services and web apps.',
      es: 'Desarrollo y mantengo una plataforma de telecomunicaciones multi-tenant y un CRM médico: servicios backend y aplicaciones web.',
    },
    figures: [
      {
        value: { en: '25+', es: '+25' },
        label: { en: 'telecom tenants', es: 'organizaciones' },
      },
      {
        value: { en: '500+', es: '+500' },
        label: { en: 'telecom users', es: 'usuarios de telefonía' },
      },
      {
        value: { en: '1,000+', es: '+1,000' },
        label: { en: 'CRM users', es: 'usuarios del CRM' },
      },
      {
        value: { en: '2M+', es: '+2 millones' },
        label: { en: 'contacts', es: 'de contactos' },
      },
    ],
    highlights: [
      {
        en: 'Developed VoIP, SMS and fax on FreeSWITCH, FusionPBX and Bandwidth, and a Flutter softphone published for iOS and Android.',
        es: 'Desarrollé VoIP, SMS y fax sobre FreeSWITCH, FusionPBX y Bandwidth, y un softphone en Flutter publicado para iOS y Android.',
      },
      {
        en: 'Implemented AI call transcription, voice agents and messaging automation with OpenAI, Qwen and LangGraph.',
        es: 'Implementé transcripción de llamadas con IA, agentes de voz y automatización de mensajería con OpenAI, Qwen y LangGraph.',
      },
      {
        en: 'Integrated NMI payments, and implemented secure authentication with OAuth 2.0, JWT rotation and role-based access control.',
        es: 'Integré pagos con NMI e implementé autenticación segura con OAuth 2.0, rotación de JWT y control de acceso por roles.',
      },
      {
        en: 'Manage AWS infrastructure and production environments, with CI/CD pipelines that cut deployment times by **more than 80%**.',
        es: 'Administro infraestructura de AWS y entornos de producción, con pipelines de CI/CD que redujeron los tiempos de despliegue en **más de un 80%**.',
      },
    ],
    stack: [
      'PHP',
      'Laravel',
      'Java',
      'Spring',
      'Python',
      'FastAPI',
      'Go',
      'React',
      'Flutter',
      'PostgreSQL',
      'FreeSWITCH',
      'FusionPBX',
      'NMI',
      'AWS',
    ],
  },
  {
    id: 'subasta',
    company: 'La Subasta Cubana',
    url: 'https://lasubastacubana.com/',
    role: {
      en: 'Senior Software Developer',
      es: 'Desarrollador sénior',
    },
    contract: true,
    start: '2024-06',
    end: '2024-11',
    summary: {
      en: 'I designed and built a car auction and purchasing platform for the U.S. Hispanic market.',
      es: 'Diseñé y construí una plataforma de subasta y compra de autos para el mercado hispano de Estados Unidos.',
    },
    highlights: [
      {
        en: 'Built search and filters across **more than 500,000 vehicles**, with VIN lookup, price estimates and market analysis.',
        es: 'Desarrollé búsqueda y filtros entre **más de 500,000 vehículos**, con consulta por VIN, estimación de precios y análisis de mercado.',
      },
      {
        en: 'Implemented bidding, security deposits, several payment methods, and SMS sign-in with one-time passwords.',
        es: 'Implementé pujas, depósitos de garantía, varios métodos de pago y acceso por SMS con contraseñas de un solo uso.',
      },
    ],
    stack: [],
  },
  {
    id: 'vixi',
    company: 'Vixi Group',
    role: {
      en: 'Lead Frontend Architect',
      es: 'Arquitecto líder de frontend',
    },
    contract: true,
    start: '2022',
    end: '2023',
    summary: {
      en: 'I designed the frontend architecture for a cryptocurrency exchange and digital asset marketplace, and built its wallet interfaces, crypto card management and gift card features.',
      es: 'Diseñé la arquitectura frontend de un exchange de criptomonedas y mercado de activos digitales, y desarrollé las interfaces de su billetera, la gestión de tarjetas cripto y las tarjetas de regalo.',
    },
    highlights: [
      {
        en: 'Cut load times by **40%** through refactoring and better caching.',
        es: 'Reduje los tiempos de carga en un **40%** con refactorización y un mejor uso de la caché.',
      },
    ],
    stack: ['Angular', 'TypeScript'],
  },
  {
    id: 'qualud',
    company: 'Qualud',
    url: 'https://www.qualud.com/',
    role: {
      en: 'Senior Software Developer',
      es: 'Desarrollador sénior',
    },
    contract: true,
    start: '2022-07',
    end: '2023-01',
    summary: {
      en: 'I built and maintained web applications for a digital health agency in Barcelona, from the frontend to the REST APIs and database integrations, and contributed to Laia, a maternal mental health platform.',
      es: 'Desarrollé y mantuve aplicaciones web para una agencia de salud digital de Barcelona, desde el frontend hasta las API REST y la integración con bases de datos, y contribuí al desarrollo de Laia, una plataforma de salud mental materna.',
    },
    highlights: [],
    stack: ['Symfony', 'Angular'],
  },
  {
    id: 'coshinlogic',
    company: 'CoshinLogic',
    role: { en: 'Software Developer', es: 'Desarrollador de software' },
    start: '2020-06',
    end: '2021-11',
    summary: {
      en: 'I built flight reservation services for private airlines, and online sales of hotel stays and airline tickets on the Sylius e-commerce platform.',
      es: 'Desarrollé servicios de reserva de vuelos para aerolíneas privadas, y la venta en línea de estadías de hotel y boletos aéreos con la plataforma de comercio electrónico Sylius.',
    },
    highlights: [
      {
        en: 'Developed web apps with Symfony, API Platform and Angular, and mobile apps with native Android and React Native.',
        es: 'Desarrollé aplicaciones web con Symfony, API Platform y Angular, y aplicaciones móviles con Android nativo y React Native.',
      },
      {
        en: 'Provided consulting, systems administration and production support for AWS and Linux infrastructure.',
        es: 'Presté servicios de consultoría, administración de sistemas y soporte en producción para infraestructura en AWS y Linux.',
      },
    ],
    stack: [
      'Symfony',
      'API Platform',
      'Sylius',
      'Angular',
      'React Native',
      'Java',
      'Android',
      'MySQL',
      'PostgreSQL',
    ],
  },
  {
    id: 'procellpos',
    company: 'ProcellPOS',
    url: 'https://procellpos.com/',
    role: { en: 'Software Developer', es: 'Desarrollador de software' },
    start: '2017-11',
    end: '2020-05',
    summary: {
      en: 'I built point-of-sale and inventory software for phone repair shops.',
      es: 'Desarrollé software de punto de venta e inventario para talleres de reparación de celulares.',
    },
    highlights: [
      {
        en: 'Built and maintained Procell Repair, an online quoting and ordering platform for repair businesses with several locations.',
        es: 'Desarrollé y mantuve Procell Repair, una plataforma de cotizaciones y pedidos en línea para talleres con varias sucursales.',
      },
      {
        en: 'Integrated payment processing services, including Authorize.net.',
        es: 'Integré servicios de procesamiento de pagos, entre ellos Authorize.net.',
      },
      {
        en: 'Developed CargoPOS, a logistics and package-shipping platform.',
        es: 'Desarrollé CargoPOS, una plataforma de logística y envío de paquetes.',
      },
    ],
    stack: [],
  },
  {
    id: 'rimed',
    company: 'RIMED',
    role: { en: 'Full-Stack Developer', es: 'Desarrollador full-stack' },
    location: 'Cienfuegos, Cuba',
    start: '2017',
    end: '2018',
    summary: {
      en: 'I built a collaborative social networking and project management platform for the education sector.',
      es: 'Desarrollé una plataforma colaborativa de red social y gestión de proyectos para el sector educativo.',
    },
    highlights: [],
    stack: ['Symfony', 'Angular', 'LDAP'],
  },
];
