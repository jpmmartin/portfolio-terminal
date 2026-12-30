import type { LeadershipArea, Localized } from './types';

export const profile = {
  name: 'Juan Pablo Moreno Martín',
  givenName: 'Juan Pablo',
  familyName: 'Moreno Martín',
  title: {
    en: 'Technical Lead and Full-Stack Engineer',
    es: 'Líder técnico e ingeniero full-stack',
  },
  tagline: {
    en: 'Payments and telephony platforms, from architecture to production.',
    es: 'Plataformas de pagos y telefonía, de la arquitectura a producción.',
  },
  /** What a recruiter looks for first. */
  facts: [
    { en: 'Miami, FL', es: 'Miami, FL' },
    { en: '9+ years of experience', es: 'Más de 9 años de experiencia' },
    { en: 'Spanish and English', es: 'Español e inglés' },
  ],
  intro: {
    en: 'I lead software development teams, design the systems they build, and still write code.',
    es: 'Lidero equipos de desarrollo de software, diseño los sistemas que construyen y sigo escribiendo código.',
  },
  career: {
    en: 'Over the past **9+ years**, I’ve taken software platforms from requirements to production across telecom, fintech, healthcare, e-commerce, automotive, logistics, travel and education.',
    es: 'En **más de 9 años** he llevado plataformas de software desde los requisitos hasta la puesta en producción, en sectores como telecomunicaciones, fintech, salud, comercio electrónico, automotriz, logística, viajes y educación.',
  },
  /** What the work consists of, the most telling first. */
  focus: [
    {
      en: 'Technical lead of a cloud telephony and messaging platform with **200+ tenants** and around **10,000 calls a day**.',
      es: 'Líder técnico de una plataforma de telefonía y mensajería en la nube con **más de 200 organizaciones** y unas **10,000 llamadas al día**.',
    },
    {
      en: 'Multi-tenant SaaS, microservices and real-time systems on AWS.',
      es: 'SaaS multi-tenant, microservicios y sistemas en tiempo real sobre AWS.',
    },
    {
      en: 'Payments with Stripe, NMI, Authorize.net and Elavon: recurring billing, saved cards, refunds and 3-D Secure.',
      es: 'Pagos con Stripe, NMI, Authorize.net y Elavon: cobros recurrentes, tarjetas guardadas, reembolsos y 3-D Secure.',
    },
    {
      en: 'Cloud telephony and messaging: VoIP, SIP, WebRTC, SMS and fax.',
      es: 'Telefonía y mensajería en la nube: VoIP, SIP, WebRTC, SMS y fax.',
    },
    {
      en: 'AI voice agents, call transcription and workflow automation with OpenAI, Qwen and LangGraph.',
      es: 'Agentes de voz con IA, transcripción de llamadas y automatización de procesos con OpenAI, Qwen y LangGraph.',
    },
    {
      en: 'Author of **three open source plugins** for the Sylius e-commerce platform: NMI payments, UPS and FedEx shipping, and subscriptions.',
      es: 'Autor de **tres plugins de código abierto** para la plataforma de comercio electrónico Sylius: pagos con NMI, envíos con UPS y FedEx, y suscripciones.',
    },
  ],
  availability: {
    en: 'Open to technical lead, team lead and senior full-stack roles, in Miami or remote.',
    es: 'Me interesan puestos de líder técnico, líder de equipo e ingeniero full-stack sénior, en Miami o remotos.',
  },
} satisfies {
  name: string;
  givenName: string;
  familyName: string;
  title: Localized;
  tagline: Localized;
  facts: Localized[];
  intro: Localized;
  career: Localized;
  focus: Localized[];
  availability: Localized;
};

export const leadership: readonly LeadershipArea[] = [
  {
    name: { en: 'Direction', es: 'Dirección' },
    text: {
      en: 'I turn requirements into a technical plan. At Zonitel that means the roadmap, the architecture standards and the implementation strategy of a platform with **200+ tenants**.',
      es: 'Convierto los requisitos en un plan técnico. En Zonitel, eso abarca la hoja de ruta, los estándares de arquitectura y la estrategia de implementación de una plataforma con **más de 200 organizaciones**.',
    },
  },
  {
    name: { en: 'People', es: 'Personas' },
    text: {
      en: 'I mentor engineers and review both their code and the architecture behind it.',
      es: 'Soy mentor de ingenieros y reviso tanto su código como la arquitectura.',
    },
  },
  {
    name: { en: 'Delivery', es: 'Ejecución' },
    text: {
      en: 'I take projects end to end, with Agile practices and technical documentation. At Zonitel I resolve the complex production incidents of a system that handles around **10,000 calls a day**.',
      es: 'Llevo los proyectos de principio a fin, con prácticas ágiles y documentación técnica. En Zonitel resuelvo los incidentes complejos en producción de un sistema que atiende unas **10,000 llamadas al día**.',
    },
  },
];

export const education = {
  degree: {
    en: 'Bachelor’s degree in Computer Engineering',
    es: 'Título universitario en Ingeniería Informática',
  },
  school: {
    en: 'University of Cienfuegos, Cuba',
    es: 'Universidad de Cienfuegos, Cuba',
  },
  years: '2012 – 2017',
  note: {
    en: 'Five-year program.',
    es: 'Carrera de cinco años.',
  },
  languages: {
    en: 'I work in Spanish and English.',
    es: 'Trabajo en español y en inglés.',
  },
} satisfies {
  degree: Localized;
  school: Localized;
  years: string;
  note: Localized;
  languages: Localized;
};

export const contact = {
  email: 'juanpablomorenomartin@gmail.com',
  phone: { label: '+1 (305) 780-0955', href: 'tel:+13057800955' },
  linkedin: {
    label: 'linkedin.com/in/juan-pablo-moreno-martin',
    href: 'https://www.linkedin.com/in/juan-pablo-moreno-martin/',
  },
  github: {
    label: 'github.com/jpmmartin',
    href: 'https://github.com/jpmmartin',
  },
} as const;
