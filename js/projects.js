/* ─────────────────────────────────────────────────────────────
   PROJECTS: edit this file to add, remove or reorder work.

   GROUPS  : the sections projects are sorted into, in display order.
   PROJECTS: each needs id, title, group, client, status, blurb, did, tags, links.
     group  : one of the GROUPS keys ('web' | 'apps' | 'academic')
     status : 'live' | 'hold' | 'private' | 'academic' | 'personal'
     shot   : { src, mode } with mode 'scroll' (tall page that scrolls on hover),
              'phone' (mobile screenshot in a phone frame) or 'static'
     art    : used when there is no screenshot: { bg, fg, icon, word } or { bg, img }
   DESIGN  : logos, flyers and posts for the Design Studio.
   ───────────────────────────────────────────────────────────── */
window.GROUPS = [
  { key: 'web', title: 'Websites', note: 'Client sites built at Digital Junction, plus one for a home business.' },
  { key: 'apps', title: 'Apps & Systems', note: 'CRMs, ops tools and shop apps that run businesses behind the scenes.' },
  { key: 'academic', title: 'Academic', note: 'Team projects from my degree.' }
];

window.PROJECTS = [
  /* ── Websites ── */
  {
    id: 'hightea-site',
    title: 'High Tea Bus',
    client: 'Lorea High Tea Bus · Digital Junction',
    group: 'web', status: 'live',
    blurb: 'A luxury high tea on a double-decker bus deserved a site that feels just as special. Routes, pricing, gift vouchers and online booking.',
    did: [
      'Designed and built the full booking website',
      'Online bookings with LatePoint + WooCommerce',
      'Routes, seasonal pricing and gift vouchers',
      'Launch flyers, posters and a review QR poster to match'
    ],
    tags: ['WordPress', 'Elementor', 'WooCommerce', 'LatePoint'],
    links: [{ label: 'Visit site', url: 'https://highteabus.co.za/' }],
    shot: { src: 'images/shots/hightea.jpg', mode: 'scroll' },
    url: 'highteabus.co.za'
  },
  {
    id: 'annie-site',
    title: 'Annie Davids Properties',
    client: 'Annie Davids · Digital Junction',
    group: 'web', status: 'live',
    blurb: 'A property site for a deceased-estate specialist, with live listings, property alerts and plain-language pages for families selling an estate.',
    did: [
      'Website with live property listings',
      'Property alerts sign-up',
      'Plain-language pages that explain estate sales',
      'Designed the Annie Davids logo'
    ],
    tags: ['Website', 'Listings', 'Logo design'],
    links: [{ label: 'Visit site', url: 'https://anniedavids.co.za/' }],
    shot: { src: 'images/shots/annie.jpg', mode: 'scroll' },
    url: 'anniedavids.co.za'
  },
  {
    id: 'lntutorials',
    title: 'LN Tutorials',
    client: 'LN Tutorials · Digital Junction',
    group: 'web', status: 'live',
    blurb: 'A website for FAIS RE5 and RE1 exam training, helping financial representatives book a seat, buy study packs and pass with confidence.',
    did: [
      'Designed and built the website in WordPress',
      'Course pages for RE5 and RE1 exam preparation',
      'Seat bookings, study packs and WhatsApp contact',
      'Mobile-first layout and SEO basics'
    ],
    tags: ['WordPress', 'Elementor', 'SEO', 'Responsive'],
    links: [{ label: 'Visit site', url: 'https://lntutorials.co.za/' }],
    shot: { src: 'images/shots/lntutorials.jpg', mode: 'scroll' },
    url: 'lntutorials.co.za'
  },
  {
    id: 'luxe',
    title: 'Luxe Hair Extensions',
    client: 'Luxe Hair · Digital Junction',
    group: 'web', status: 'live',
    blurb: 'A product-led site for a hair extensions brand, plus a steady stream of social posts to match.',
    did: [
      'Designed and built the website in WordPress',
      'Product-led layout, mobile and SEO',
      'Social media posts and promos'
    ],
    tags: ['WordPress', 'Elementor', 'SEO', 'Social media'],
    links: [
      { label: 'Visit site', url: 'https://luxehairextensionscpt.co.za/' }
    ],
    shot: { src: 'images/luxehairextensionscpt.co.za_(Nest Hub Max).png', mode: 'static' },
    url: 'luxehairextensionscpt.co.za'
  },
  {
    id: 'mvs',
    title: 'MVS Property Group',
    client: 'MVS Property Group · Digital Junction',
    group: 'web', status: 'live',
    blurb: 'A real estate website for a property group, with branding and flyers to tie it all together.',
    did: [
      'Designed and built the website in WordPress',
      'Brand board and promotional flyer',
      'Mobile-first layout and SEO basics'
    ],
    tags: ['WordPress', 'Elementor', 'Branding', 'Responsive'],
    links: [
      { label: 'Visit site', url: 'https://mvspropertygroupcpt.co.za/' }
    ],
    shot: { src: 'images/mvspropertygroupcpt.co.za_(Nest Hub Max).png', mode: 'static' },
    url: 'mvspropertygroupcpt.co.za'
  },
  {
    id: 'kayla',
    title: 'Kayla\u2019s Samoosas',
    client: 'Personal project',
    group: 'web', status: 'personal',
    blurb: 'Five fillings, one perfect fold. A warm, hungry-making site for a home samoosa business, with the menu, frozen vs fried pricing and WhatsApp ordering.',
    did: [
      'Designed the Kayla\u2019s Samoosas logo and brand',
      'Filling picker and frozen-or-fried comparison',
      'WhatsApp ordering, no checkout faff'
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Logo design'],
    links: [{ label: 'Visit site', url: 'https://mikayla-govender.github.io/kaylas-samoosas/' }],
    shot: { src: 'images/shots/kayla.jpg', mode: 'scroll' },
    url: 'kaylas-samoosas'
  },

  /* ── Apps & systems ── */
  {
    id: 'hightea-ops',
    title: 'High Tea Bus Ops App & Plugins',
    client: 'Lorea High Tea Bus · Digital Junction',
    group: 'apps', status: 'private',
    blurb: 'Behind the booking site: an ops app the team uses to run trips day to day, and custom WordPress plugins for the bits off-the-shelf tools couldn\u2019t do.',
    did: [
      'Ops app for running trips and bookings',
      'Custom WordPress plugins built in PHP',
      'Ties into the LatePoint + WooCommerce booking flow'
    ],
    tags: ['Web app', 'Custom plugins', 'PHP', 'WordPress'],
    links: [{ label: 'Ops app', url: 'https://highteabus.co.za/ops/' }],
    shot: { src: 'images/shots/hightea-ops.png', mode: 'phone', bg: 'radial-gradient(circle at 30% 20%, #F9DDE6, #B84A6E)' },
    url: 'highteabus.co.za/ops'
  },
  {
    id: 'annie-crm',
    title: 'Annie Davids CRM',
    client: 'Annie Davids · Digital Junction',
    group: 'apps', status: 'private',
    blurb: 'A CRM behind the property site where staff, sellers and buyers each sign in and land on their own screens.',
    did: [
      'Separate views for staff, sellers and buyers',
      'One sign-in page, role-based screens',
      'Built to match the Annie Davids brand'
    ],
    tags: ['CRM', 'Web app', 'Role-based logins'],
    links: [{ label: 'CRM login', url: 'https://crm.anniedavids.co.za/' }],
    art: { bg: '#1E1A17', img: 'images/design/logo-annie-davids.png' }
  },
  {
    id: 'lekker',
    title: 'Lekker Roots Shop App',
    client: 'Lekker Roots · SA groceries in Switzerland',
    group: 'apps', status: 'live',
    blurb: 'A shopping app for Saffas in Switzerland who miss home. Installable on your phone, one-tap re-ordering of "your usual", and an arcade where you can play, earn and save.',
    did: [
      'Mobile-first shopping app you can add to your home screen',
      'Free-delivery progress bar and "your usual" quick re-order',
      'Lekker Roots Arcade: games that earn shoppers discounts',
      'Boarding-pass style flyer for their market stand and new shop'
    ],
    tags: ['PWA', 'WordPress', 'Mobile UX', 'Gamification'],
    links: [{ label: 'Open the app', url: 'https://lekkerroots2.digitaljunction.co.za/app/' }],
    shot: { src: 'images/shots/lekker.jpg', mode: 'phone' }
  },
  {
    id: 'wm',
    title: 'WM Meter Readings',
    client: 'WM Fix & Finish',
    group: 'apps', status: 'private',
    blurb: 'Meter readings, made simple. Property owners see their monthly electricity and water use, with a photo backing every reading.',
    did: [
      'Every reading backed by a photo of the meter',
      'Leaks and unusual use flagged early',
      'Monthly reports owners can download',
      'Designed the WM app logo'
    ],
    tags: ['Web app', 'React', 'Next.js', 'Logo design'],
    links: [{ label: 'Open the app', url: 'https://app.wmfixandfinish.co.za/' }],
    shot: { src: 'images/shots/wm.jpg', mode: 'static' },
    url: 'app.wmfixandfinish.co.za'
  },
  {
    id: 'echo',
    title: 'DJ Echo',
    client: 'Digital Junction · internal tool',
    group: 'apps', status: 'private',
    blurb: 'Our team is split between South Africa and Switzerland. Echo keeps requests and deadlines in one place so nothing gets lost between time zones.',
    did: [
      'Request and deadline tracker for the SA + Swiss team',
      'Simple sign-in, team members can reset each other\u2019s access',
      'Designed to be calm and quick to scan'
    ],
    tags: ['Web app', 'React', 'Next.js', 'Internal tools'],
    links: [{ label: 'Login page', url: 'https://echo.digitaljunction.co.za/' }],
    art: { bg: '#3F51D6', fg: '#FFFFFF', icon: 'echo', word: 'Echo' }
  },
  {
    id: 'cue',
    title: 'DJ Cue CRM',
    client: 'Digital Junction · internal tool',
    group: 'apps', status: 'hold',
    blurb: 'A CRM for keeping track of Digital Junction\u2019s clients, leads and follow-ups. On hold for now while we focus on client work.',
    did: ['Client, lead and follow-up tracking'],
    tags: ['CRM', 'Web app'],
    links: [],
    art: { bg: '#0E3442', fg: '#F7C9B2', icon: 'cue', word: 'Cue' }
  },

  /* ── Academic ── */
  {
    id: 'tenderconnect',
    title: 'TenderConnect',
    client: 'Final-year project · with AWS South Africa',
    group: 'academic', status: 'academic',
    blurb: 'An AI-assisted tender platform for SA businesses, built in an Agile team in collaboration with AWS South Africa.',
    did: [
      'System design, front-end development, testing and deployment',
      'AI-driven tender categorisation',
      'UX research, wireframes and the hi-fi prototype'
    ],
    tags: ['React', 'TypeScript', 'AWS', 'Agile'],
    links: [],
    shot: { src: 'images/Home%20%281%29.png', mode: 'static' },
    url: 'tenderconnect'
  },
  {
    id: 'luckypig',
    title: 'Lucky Pig',
    client: 'Android game · team project',
    group: 'academic', status: 'academic',
    blurb: 'A casino-themed Android game: Blackjack, Roulette and Slots, with biometric login, a daily spin wheel, leaderboards and multi-language support.',
    did: [
      'Gameplay logic and UI/UX components in Kotlin',
      'Android Studio, Firebase and a Node.js REST API',
      'Git branching across a cross-functional team'
    ],
    tags: ['Kotlin', 'Android Studio', 'Firebase', 'Git'],
    links: [],
    art: { bg: 'linear-gradient(135deg,#0D1B2A,#3D1F5E)', img: 'images/lp_logo.png' }
  }
];

window.DESIGN = {
  logos: [
    { src: 'images/design/logo-mg.webp', title: 'Personal brand', who: 'Marcelle Govender' },
    { src: 'images/design/logo-kaylas.webp', title: 'Logo', who: 'Kayla\u2019s Samoosas' },
    { src: 'images/design/logo-annie-davids.png', title: 'Logo', who: 'Annie Davids Properties', dark: true },
    { src: 'images/design/logo-wm.webp', title: 'App logo', who: 'WM Fix & Finish' },
    { src: 'images/design/logo-melissa-meyer.webp', title: 'Logo', who: 'Melissa Meyer Operations Consultancy' },
    { src: 'images/htb-branding.png', title: 'Brand board', who: 'High Tea Bus', wide: true },
    { src: 'images/mvs-branding.png', title: 'Brand board', who: 'MVS Property Group', wide: true }
  ],
  flyers: [
    { src: 'images/design/htb-mad-hatter.jpg', title: 'Mad Hatter high tea poster', who: 'High Tea Bus' },
    { src: 'images/htb_flyer.png', title: 'Launch flyer', who: 'High Tea Bus' },
    { src: 'images/design/lekker-roots-boarding-pass.png', title: 'Boarding pass flyer', who: 'Lekker Roots' },
    { src: 'images/design/htb-review-poster.webp', title: 'Review QR poster', who: 'High Tea Bus' },
    { src: 'images/luxe-dj-bizhub.jpg', title: 'BizHub \u201cList your business free\u201d', who: 'Digital Junction' },
    { src: 'images/MVS_Flyer.jpg', title: 'Promotional flyer', who: 'MVS Property Group' }
  ],
  posts: [
    { src: 'images/design/african-drum-post.webp', title: 'Handcrafted drum product post', who: 'Product design' },
    { src: 'images/design/infiyue-post.webp', title: 'Sun serum product post', who: 'Infiyue' },
    { src: 'images/luxe-hair-products.jpg', title: 'Hair care products', who: 'Luxe Hair' },
    { src: 'images/luxe-tone-treat.jpg', title: 'Tone & treat', who: 'Luxe Hair' },
    { src: 'images/CoverPagePosts.png', title: 'Awareness post', who: 'Digital Junction' },
    { src: 'images/CoverPagePosts%20%281%29.png', title: 'Awareness post series', who: 'Digital Junction' },
    { src: 'images/luxe-tools.jpg', title: 'Styling tools', who: 'Luxe Hair' },
    { src: 'images/luxe-moyoko.jpg', title: 'Moyoko promo', who: 'Luxe Hair' }
  ]
};
