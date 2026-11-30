// src/data/projects.js
const projects = [
  {
    id: 1,
    title: 'JODO – E-commerce & Inventory Platform',
    shortDescription: 'Enterprise MERN-based e-commerce and operations platform with multi-branch inventory tracking, batch imports, and real-time alerts.',
    description:
      'A MERN-based e-commerce and operations platform designed to support product management, inventory tracking, and business operations.',
    categories: ['Full Stack', 'MERN Stack', 'React.js', 'Backend'],
    problemSolved: 'Fragmented retail operations leading to stockouts, manual error-prone inventory updates across physical branches, and slow order dispatching.',
    solution: 'Engineered an integrated commerce OS supporting automated low-stock triggers, multi-branch stock transfers, bulk CSV imports, and reactive admin order management.',
    features: [
      'Product management & catalog builder',
      'Multi-branch inventory tracking & reservations',
      'Batch product imports via CSV/Excel',
      'Inter-branch stock transfers with status trail',
      'Low-stock alerts & stockout forecasting',
      'Executive admin workflows with live order tracking',
      'Mobile-responsive dashboard interface',
    ],
    contribution:
      'Worked on product management, inventory-related features, batch imports, stock transfers, responsive UI improvements, admin workflows, and live frontend updates.',
    challenges: 'Ensuring atomic inventory updates and preventing race conditions during concurrent stock reservations across multiple branch locations.',
    learnings: 'Advanced MongoDB transaction handling, scalable component design patterns in React, and building performant admin data tables.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'Tailwind CSS'],
    liveUrl: 'https://jodo-tau.vercel.app',
    githubUrl: null, // Keep editable or null
    image: '/images/jodo-banner.png',
    previewImage: '/images/jodo-home.png',
    featured: true,
  },
  {
    id: 2,
    title: 'TARINI – Jewellery E-commerce Marketplace',
    shortDescription: 'Luxury jewellery marketplace delivering high-conversion category browsing, interactive cart/wishlist, and elegant aesthetics.',
    description:
      'A responsive jewellery marketplace where vendors can list products and customers can browse and shop through an elegant online shopping experience.',
    categories: ['Full Stack', 'MERN Stack', 'React.js', 'Frontend'],
    problemSolved: 'Traditional jewellery storefronts suffer from heavy image loading times, confusing navigation for intricate jewelry variations, and poor mobile shopping UX.',
    solution: 'Designed an elegant, lightweight digital storefront with categorized browsing (rings, necklaces, bracelets), responsive image rendering, wishlists, and cart states.',
    features: [
      'Curated product listings with high-res galleries',
      'Intelligent category & metal browsing',
      'Dynamic product details & specification view',
      'Persistent wishlist & quick-view drawers',
      'Optimized shopping cart experience',
      'Premium dark/gold aesthetic shopping interface',
      'Fully responsive mobile navigation',
    ],
    contribution:
      'Worked on product listings, category browsing, product details, wishlist, cart experience, and premium frontend improvements.',
    challenges: 'Designing a smooth micro-interaction experience for wishlist and cart operations while maintaining instantaneous page responsiveness.',
    learnings: 'Mastering client-side state management, custom animation orchestrations with Framer Motion, and mobile-first luxury e-commerce layouts.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'Tailwind CSS'],
    liveUrl: 'https://tarini.vercel.app',
    githubUrl: null,
    image: '/images/tarini-banner.png',
    previewImage: '/images/tarini-hero.png',
    featured: true,
  },
  {
    id: 3,
    title: 'Venzo Wood CRM – Operations & Order Tracking Platform',
    shortDescription: 'Modern enterprise CRM & production management platform with automated QR generation, order pipelines, client portals, and live analytics.',
    description:
      'A comprehensive Full Stack CRM and operations management web platform built for custom furniture manufacturing, lead management, and live order tracking.',
    categories: ['Full Stack', 'MERN Stack', 'React.js', 'Backend'],
    problemSolved: 'Disjointed communication between manufacturing units, sales teams, and clients resulting in delayed delivery tracking, manual invoicing errors, and lack of QR-verified warranty certificates.',
    solution: 'Built an end-to-end cloud CRM featuring real-time kanban order pipelines, automated A4 QR master warranty certificates, role-based client & staff dashboards, and integrated notification systems.',
    features: [
      'Interactive Order Pipeline & Status Tracking',
      'Automated Dynamic QR Code Label & Certificate Generator',
      'Client Onboarding, Invoicing & Quotations Module',
      'Executive Analytics Dashboard with Recharts',
      'Role-Based Access Control (Admin, Sales, Factory Floor)',
      'Push Notifications & Mobile-Responsive Interface',
      'Real-Time MongoDB & Supabase Cloud Integration',
    ],
    contribution:
      'Designed and developed full-stack features including order tracking pipelines, automated QR code generation, client database management, responsive UI dashboards, and REST API integrations.',
    challenges: 'Designing dynamic, pixel-perfect PDF & QR print label generation algorithms across varied paper formats (1-up, 8-up sheets) while keeping rendering lightning fast.',
    learnings: 'Advanced full-stack architecture with Next.js & React 19, MongoDB aggregation pipelines, automated document rendering, and production deployment on Vercel.',
    tech: ['Next.js', 'React.js', 'Node.js', 'MongoDB', 'Supabase', 'Tailwind CSS', 'REST API'],
    liveUrl: 'https://venzowoodcrm.vercel.app/',
    githubUrl: null,
    image: '/images/venzo-banner.png',
    previewImage: '/images/venzowood-logo.png',
    featured: true,
  },
];

export default projects;

