import type { Project } from './types';

const SYMFONY_RECIPES =
  'https://github.com/symfony/recipes-contrib/tree/main/jpmmartin';

const MIT = {
  en: 'Open source, MIT license',
  es: 'Código abierto, licencia MIT',
};

export const projects: readonly Project[] = [
  {
    id: 'merchantflow',
    name: 'MerchantFlow',
    summary: {
      en: 'A multi-merchant payment platform on Stripe test mode, built to stay correct when the card processor times out, responds twice or reports the outcome late.',
      es: 'Una plataforma de pagos para varios comercios, con Stripe en modo de prueba, pensada para mantener los datos correctos aunque el procesador de tarjetas no responda, responda dos veces o informe tarde del resultado.',
    },
    highlights: [
      {
        en: 'Card payments on Stripe with 3-D Secure, capture, void, and full or partial refunds.',
        es: 'Pagos con tarjeta en Stripe con 3-D Secure, captura, anulación y reembolsos totales o parciales.',
      },
      {
        en: 'Idempotent payment operations, a double-entry ledger with its rules enforced by PostgreSQL, and an audit trail of every change.',
        es: 'Operaciones de pago idempotentes, un libro contable de partida doble cuyas reglas hace cumplir el propio PostgreSQL, y un registro de auditoría de cada cambio.',
      },
      {
        en: 'Signed Stripe webhooks for outcomes that arrive late, and strict isolation between merchants.',
        es: 'Webhooks de Stripe firmados para los resultados que llegan tarde, y aislamiento estricto entre comercios.',
      },
    ],
    stack: ['TypeScript', 'NestJS', 'React', 'PostgreSQL', 'Stripe'],
    repo: 'https://github.com/jpmmartin/merchantflow',
    caveat: {
      en: 'Sandbox only: Stripe test mode and synthetic data.',
      es: 'Solo entorno de pruebas: Stripe en modo de prueba y datos sintéticos.',
    },
  },
  {
    id: 'nmi',
    name: 'SyliusNmiPlugin',
    summary: {
      en: 'Card payments through the NMI gateway, for stores on the Sylius e-commerce platform. Card details are tokenized in the shopper’s browser, so the store never handles them.',
      es: 'Pagos con tarjeta a través de la pasarela NMI, para tiendas de la plataforma de comercio electrónico Sylius. Los datos de la tarjeta se tokenizan en el navegador del comprador, así que nunca pasan por la tienda.',
    },
    highlights: [
      {
        en: '3-D Secure, delayed capture, voids, refunds and saved cards.',
        es: '3-D Secure, captura diferida, anulaciones, reembolsos y tarjetas guardadas.',
      },
      {
        en: 'Signature-verified webhooks record chargebacks, failed settlements and refunds made in NMI’s portal.',
        es: 'Webhooks con firma verificada que registran contracargos, liquidaciones fallidas y reembolsos hechos en el portal de NMI.',
      },
    ],
    stack: ['PHP', 'Symfony', 'Sylius', 'NMI'],
    repo: 'https://github.com/jpmmartin/SyliusNmiPlugin',
    composer: 'jpmmartin/sylius-nmi-plugin',
    license: MIT,
  },
  {
    id: 'shipping',
    name: 'SyliusShippingCarriersPlugin',
    summary: {
      en: 'UPS and FedEx for Sylius stores: live rates at checkout, shipping labels, customs paperwork and tracking.',
      es: 'UPS y FedEx para tiendas Sylius: tarifas en tiempo real al pagar, etiquetas de envío, documentos de aduana y seguimiento.',
    },
    highlights: [
      {
        en: 'Checkout keeps working when a carrier is down.',
        es: 'El proceso de compra sigue funcionando aunque UPS o FedEx no respondan.',
      },
    ],
    stack: ['PHP', 'Symfony', 'Sylius'],
    repo: 'https://github.com/jpmmartin/SyliusShippingCarriersPlugin',
    composer: 'jpmmartin/sylius-shipping-carriers-plugin',
    license: MIT,
  },
  {
    id: 'subscription',
    name: 'SyliusSubscriptionPlugin',
    summary: {
      en: 'Product subscriptions for Sylius stores: plans, renewals, free trials and prepaid deliveries.',
      es: 'Venta de productos por suscripción para tiendas Sylius: planes, renovaciones, pruebas gratuitas y entregas prepagadas.',
    },
    highlights: [
      {
        en: 'If a renewal runs twice, the customer is still charged only once.',
        es: 'Si una renovación se ejecuta dos veces, al cliente se le cobra una sola vez.',
      },
    ],
    stack: ['PHP', 'Symfony', 'Sylius'],
    repo: 'https://github.com/jpmmartin/SyliusSubscriptionPlugin',
    composer: 'jpmmartin/sylius-subscription-plugin',
    license: MIT,
  },
];

/** Said once, about the three plugins together. */
export const pluginsNote = {
  text: {
    en: 'All three Sylius plugins are open source and published on Packagist, with install recipes merged into',
    es: 'Los tres plugins de Sylius son de código abierto, están publicados en Packagist y tienen recetas de instalación aceptadas en',
  },
  link: { label: 'symfony/recipes-contrib', href: SYMFONY_RECIPES },
} as const;
