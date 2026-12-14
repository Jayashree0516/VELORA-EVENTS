import { packageImages } from './eventImages.js';

export const packages = [
  {
    name: 'The Essential',
    image: packageImages.essential.src,
    imageAlt: packageImages.essential.alt,
    label: 'A considered beginning',
    description: 'For hosts who have the vision and want experienced guidance to bring the key pieces together.',
    features: ['Planning consultation', 'Creative direction', 'Venue and vendor guidance', 'Event-day coordination'],
  },
  {
    name: 'The Signature',
    image: packageImages.signature.src,
    imageAlt: packageImages.signature.alt,
    label: 'Our full-service experience',
    description: 'A complete planning partnership, shaped around your celebration from the first idea to the final detail.',
    features: ['Everything in Essential', 'Full planning and supplier management', 'Event design and styling', 'Guest experience planning'],
    featured: true,
  },
  {
    name: 'The Bespoke',
    image: packageImages.bespoke.src,
    imageAlt: packageImages.bespoke.alt,
    label: 'Made entirely your own',
    description: 'For ambitious, multi-day or destination occasions that call for a tailored team and a thoughtful plan.',
    features: ['A dedicated planning team', 'Custom scope and production plan', 'Multi-day event coordination', 'Destination and travel support'],
  },
];
