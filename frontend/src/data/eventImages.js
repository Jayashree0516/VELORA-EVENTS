const localImage = (path) => `/images/${path}.jpg`;

export const homeImages = {
  hero: {
    src: localImage('home/hero'),
    alt: 'A warmly lit reception space prepared for an elegant celebration',
  },
  editorial: {
    src: localImage('home/editorial'),
    alt: 'An intimate outdoor wedding reception arranged beneath the trees',
  },
  serviceCards: {
    'wedding-celebrations': {
      src: localImage('home/service-wedding'),
      alt: 'A wedding celebration styled with soft florals and warm light',
    },
    'corporate-events': {
      src: localImage('home/service-corporate'),
      alt: 'Guests gathered for a polished corporate event',
    },
    'private-celebrations': {
      src: localImage('home/service-private'),
      alt: 'A refined dinner table set for a private celebration',
    },
  },
  featuredWork: [
    { title: 'A destination at dusk', category: 'Destination', image: localImage('home/project-garden'), alt: 'A garden venue set for an evening celebration', detail: 'A gathering under the open sky' },
    { title: 'The room comes alive', category: 'Corporate', image: localImage('home/project-corporate'), alt: 'A lively event space ready to welcome guests', detail: 'A company celebration' },
    { title: 'An evening to remember', category: 'Private', image: localImage('home/project-private'), alt: 'A warmly styled space for an intimate occasion', detail: 'A private milestone' },
    { title: 'A moment in the spotlight', category: 'Weddings', image: localImage('home/project-destination'), alt: 'A dramatic event setting illuminated for the evening', detail: 'A celebration after sunset' },
  ],
  galleryPreview: [
    { src: localImage('home/gallery-dinner'), alt: 'A beautifully arranged dinner table with candlelight', caption: 'An evening around the table' },
    { src: localImage('home/gallery-celebration'), alt: 'Guests gathered to celebrate together', caption: 'A room full of good energy' },
    { src: localImage('home/gallery-stage'), alt: 'A stage lit for a special event', caption: 'The moment in the spotlight' },
    { src: localImage('home/gallery-destination'), alt: 'An outdoor venue prepared for a destination event', caption: 'A setting worth travelling for' },
  ],
};

export const aboutImages = {
  introduction: {
    src: localImage('about/intro-planning'),
    alt: 'An event plan and notes arranged on a working desk',
  },
  story: {
    src: localImage('about/story-team'),
    alt: 'A team sharing ideas around a table',
  },
  approach: {
    src: localImage('about/approach-florals'),
    alt: 'A carefully chosen floral detail for an event design',
  },
  careServices: [
    { title: 'Event Planning & Coordination', description: 'Planning, scheduling and coordinating every detail.', src: localImage('about/care-planning'), alt: 'A team coordinating plans around a laptop and notebook' },
    { title: 'Venue Selection & Setup', description: 'Venue arrangements, layouts and seating coordination.', src: localImage('about/care-venue'), alt: 'A grand event venue arranged with round tables and seating' },
    { title: 'Décor & Styling', description: 'Floral designs, stage decoration and event themes.', src: localImage('about/care-styling'), alt: 'A celebration table styled with flowers and place settings' },
    { title: 'Catering Coordination', description: 'Menu planning and food presentation arrangements.', src: localImage('about/care-catering'), alt: 'A plated meal presented at a dining table' },
    { title: 'Photography & Videography', description: 'Capturing special moments and lasting memories.', src: localImage('about/care-photography'), alt: 'A couple sharing a moment during a wedding celebration' },
    { title: 'Entertainment & Guest Experience', description: 'Music, lighting, entertainment and guest arrangements.', src: localImage('about/care-entertainment'), alt: 'An audience enjoying a live performance together' },
  ],
  behindScenes: [
    { src: localImage('about/behind-table'), alt: 'A table being dressed with thoughtful event details', caption: 'Styling the details' },
    { src: localImage('about/behind-team'), alt: 'A team working together during event preparation', caption: 'Working through the plan' },
    { src: localImage('about/behind-planning'), alt: 'Planning notes and visual references for an event', caption: 'Gathering ideas and references' },
  ],
};

export const serviceImages = {
  'wedding-celebrations': { src: localImage('services/wedding'), alt: 'A wedding venue prepared for a romantic celebration' },
  'corporate-events': { src: localImage('services/corporate'), alt: 'A contemporary space arranged for a business event' },
  'private-celebrations': { src: localImage('services/private'), alt: 'A festive setting prepared for a private celebration' },
  'destination-events': { src: localImage('services/destination'), alt: 'A scenic destination setting for a special occasion' },
  'event-design-decor': { src: localImage('services/design'), alt: 'Floral event styling arranged with care' },
  'production-logistics': { src: localImage('services/production'), alt: 'A professional event space prepared for production' },
};

export const serviceDetailImages = {
  'wedding-celebrations': [
    { src: localImage('service-details/wedding-ceremony'), alt: 'A wedding ceremony framed by flowers and greenery', caption: 'The ceremony setting' },
    { src: localImage('service-details/wedding-table'), alt: 'A formal wedding table styled with floral details', caption: 'Reception table styling' },
    { src: localImage('service-details/wedding-garden'), alt: 'An outdoor wedding table arranged in a garden', caption: 'A garden reception' },
  ],
  'corporate-events': [
    { src: localImage('service-details/corporate-talk'), alt: 'A speaker presenting to an audience at a business event', caption: 'A gathering with purpose' },
    { src: localImage('service-details/corporate-stage'), alt: 'A group on stage at a corporate event', caption: 'The stage and presentation' },
    { src: localImage('service-details/corporate-panel'), alt: 'A panel discussion taking place in front of an audience', caption: 'Ideas shared in good company' },
  ],
  'private-celebrations': [
    { src: localImage('service-details/private-birthday'), alt: 'An elegant birthday celebration with floral decorations', caption: 'A birthday made personal' },
    { src: localImage('service-details/private-cake'), alt: 'A celebration cake arranged for a special occasion', caption: 'A thoughtful finishing touch' },
    { src: localImage('service-details/private-champagne'), alt: 'Champagne glasses set out for an intimate celebration', caption: 'A toast to the occasion' },
  ],
  'destination-events': [
    { src: localImage('service-details/destination-banquet'), alt: 'A long dining table beneath a chandelier', caption: 'An evening in a special setting' },
    { src: localImage('service-details/destination-beach'), alt: 'A ceremony arrangement beside the water', caption: 'A ceremony by the shore' },
    { src: localImage('service-details/destination-ceremony'), alt: 'An outdoor ceremony arranged in a scenic location', caption: 'A destination ceremony' },
  ],
  'event-design-decor': [
    { src: localImage('service-details/design-tablescape'), alt: 'An outdoor table styled with considered place settings', caption: 'A considered tablescape' },
    { src: localImage('service-details/design-flowers'), alt: 'Flowers arranged as a refined event detail', caption: 'Floral design' },
    { src: localImage('service-details/design-setting'), alt: 'A formal event table set for guests', caption: 'The complete setting' },
  ],
  'production-logistics': [
    { src: localImage('service-details/production-conference'), alt: 'A conference space prepared for a presentation', caption: 'Technical and event planning' },
    { src: localImage('service-details/production-venue'), alt: 'A venue interior ready for an event', caption: 'Preparing the venue' },
    { src: localImage('service-details/production-coordination'), alt: 'A team coordinating details around a table', caption: 'Coordination behind the scenes' },
  ],
};

export const portfolioImages = [
  { title: 'Gathered in the garden', category: 'Weddings', image: localImage('portfolio/gathered-garden'), alt: 'Guests celebrating together beneath an open sky', detail: 'A garden celebration' },
  { title: 'The room for new ideas', category: 'Corporate', image: localImage('portfolio/leadership-stage'), alt: 'An audience gathered for a large event', detail: 'A leadership gathering' },
  { title: 'An evening, beautifully set', category: 'Private', image: localImage('portfolio/private-evening'), alt: 'A special event space filled with guests', detail: 'A private celebration' },
  { title: 'A weekend away', category: 'Destination', image: localImage('portfolio/destination-weekend'), alt: 'A distinctive venue prepared for an event', detail: 'A destination occasion' },
  { title: 'The art of the occasion', category: 'Weddings', image: localImage('portfolio/gala-evening'), alt: 'A fashion-forward celebration with guests', detail: 'An evening of celebration' },
  { title: 'A launch to remember', category: 'Corporate', image: localImage('portfolio/product-reveal'), alt: 'A contemporary space arranged for a product event', detail: 'A product reveal' },
];

export const galleryImageAssets = [
  { src: localImage('gallery/conference'), alt: 'A conference room arranged for an event', category: 'Corporate', caption: 'Ideas shared in good company' },
  { src: localImage('gallery/lobby'), alt: 'A welcoming venue lobby ready for guests', category: 'Destination', caption: 'The welcome begins here' },
  { src: localImage('gallery/audience'), alt: 'Guests listening together at a live event', category: 'Corporate', caption: 'An audience gathered together' },
  { src: localImage('gallery/confetti'), alt: 'Guests celebrating beneath falling confetti', category: 'Private', caption: 'A joyful moment together' },
  { src: localImage('gallery/roundtable'), alt: 'Guests gathered around a table for conversation', category: 'Private', caption: 'A table for good conversation' },
  { src: localImage('gallery/arrival'), alt: 'Guests arriving at an event venue', category: 'Destination', caption: 'The anticipation of arrival' },
  { src: localImage('gallery/concert'), alt: 'A crowd gathered in a concert hall', category: 'Corporate', caption: 'A room filled with energy' },
  { src: localImage('gallery/gathering'), alt: 'A diverse group gathered for an indoor event', category: 'Weddings', caption: 'Together for the occasion' },
];

export const packageImages = {
  essential: { src: localImage('packages/essential'), alt: 'An outdoor dining arrangement for an intimate gathering' },
  signature: { src: localImage('packages/signature'), alt: 'A long table arranged for a full-service celebration' },
  bespoke: { src: localImage('packages/bespoke'), alt: 'A contemporary venue prepared for a bespoke event' },
};
