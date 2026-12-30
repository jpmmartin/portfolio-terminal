import type { SkillGroup } from './types';

/** The leadership section as a row, for the paper, where it does not fit whole. */
export const leadershipOnPaper: SkillGroup = {
  id: 'leadership',
  name: { en: 'Leadership', es: 'Liderazgo' },
  skills: [
    { en: 'Technical planning', es: 'Planificación técnica' },
    { en: 'Mentoring', es: 'Mentoría' },
    {
      en: 'Code and architecture reviews',
      es: 'Revisión de código y arquitectura',
    },
    { en: 'Agile practices', es: 'Prácticas ágiles' },
    { en: 'Technical documentation', es: 'Documentación técnica' },
  ],
};

/** The specialty first: payments and telephony. */
export const skills: readonly SkillGroup[] = [
  {
    id: 'payments',
    name: { en: 'Payments', es: 'Pagos' },
    skills: [
      'Stripe',
      'NMI',
      'Authorize.net',
      'Elavon Converge',
      'Plaid',
      'ACH',
      '3-D Secure',
    ],
  },
  {
    id: 'telephony',
    name: { en: 'Telephony', es: 'Telefonía' },
    skills: [
      'FreeSWITCH',
      'FusionPBX',
      'Kamailio',
      'SIP',
      'WebRTC',
      'JsSIP',
      'Bandwidth',
    ],
  },
  {
    id: 'architecture',
    name: { en: 'Architecture', es: 'Arquitectura' },
    skills: [
      { en: 'Microservices', es: 'Microservicios' },
      { en: 'Distributed systems', es: 'Sistemas distribuidos' },
      { en: 'Multi-tenant SaaS', es: 'SaaS multi-tenant' },
      {
        en: 'Event-driven architecture',
        es: 'Arquitectura orientada a eventos',
      },
      {
        en: 'Performance and scalability',
        es: 'Rendimiento y escalabilidad',
      },
    ],
  },
  {
    id: 'backend',
    name: { en: 'Backend', es: 'Backend' },
    skills: [
      'PHP',
      'Symfony',
      'Laravel',
      'Python',
      'FastAPI',
      'TypeScript',
      'Node.js',
      'NestJS',
      'Go',
      'Java',
      'Spring',
      'GraphQL',
    ],
  },
  {
    id: 'frontend',
    name: { en: 'Frontend and mobile', es: 'Frontend y móvil' },
    skills: [
      'React',
      'Angular',
      'JavaScript',
      'Vite',
      'Tailwind CSS',
      'Flutter',
      'React Native',
      'Android',
    ],
  },
  {
    id: 'ai',
    name: { en: 'AI and automation', es: 'IA y automatización' },
    skills: [
      'OpenAI',
      'Qwen',
      'LangChain',
      'LangGraph',
      'MCP',
      'RAG',
      'n8n',
      'Claude Code',
    ],
  },
  {
    id: 'data',
    name: { en: 'Data and infrastructure', es: 'Datos e infraestructura' },
    skills: [
      'PostgreSQL',
      'MySQL',
      'Redis',
      'Elasticsearch',
      'AWS',
      'Docker',
      'NGINX',
      'Linux',
      'GitHub Actions',
      'Jenkins',
    ],
  },
  {
    id: 'quality',
    name: {
      en: 'Security, testing and monitoring',
      es: 'Seguridad, pruebas y monitoreo',
    },
    skills: [
      'OAuth 2.0',
      'JWT',
      'SSO',
      'RBAC',
      'LDAP',
      'Jest',
      'Cypress',
      'Datadog',
      'CloudWatch',
    ],
  },
];
