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
    title: 'CKYC Banking Application',
    company: 'MISCOT System Pvt. Ltd.',
    shortDescription: 'High-security banking infrastructure automating Central KYC customer onboarding, biometric eKYC, and SFTP batch verification.',
    description:
      'An enterprise banking application supporting Central Know Your Customer (CKYC) operations and customer onboarding workflows.',
    categories: ['Backend', 'Full Stack'],
    problemSolved: 'Strict regulatory financial guidelines demanding error-free validation of customer identification documents with zero tolerance for data leaks or processing bottlenecks.',
    solution: 'Implemented mission-critical backend modules integrating SFTP batch pipelines, automated PAN/OVD validation, and optimized Oracle database transactions.',
    features: [
      'Customer onboarding & document validation',
      'Real-time PAN verification & eKYC processing',
      'Officially Valid Document (OVD) verification',
      'Automated CKYC registration pipelines',
      'Secure encrypted file validation & SFTP batch transfer',
      'Database query optimization for massive records',
      'Production diagnostics and hotfix resolutions',
    ],
    contribution:
      'Developed and maintained CKYC modules, supported secure data exchange, worked on database query optimization, handled batch processing, and resolved production issues.',
    challenges: 'Handling millions of customer records within stringent response times while conforming strictly to financial data privacy compliance.',
    learnings: 'Deep understanding of enterprise architectural integrity, SFTP protocols, stored procedures in Oracle DB, and robust backend resilience.',
    tech: ['VB.NET', 'ASP.NET', '.NET Framework', 'Oracle Database', 'Windows Services', 'SFTP'],
    liveUrl: null, // Enterprise project - no public demo
    githubUrl: null,
    image: null,
    featured: true,
    isEnterprise: true,
  },
];

export default projects;

