// src/data/projects.js
const projects = [
  {
    id: 1,
    title: 'JODO – E-commerce & Inventory Platform',
    description:
      'A MERN-based e-commerce and operations platform designed to support product management, inventory tracking, and business operations.',
    features: [
      'Product management',
      'Inventory tracking',
      'Batch imports',
      'Inter-branch stock transfers',
      'Low-stock alerts',
      'Stock reservations',
      'Admin workflows',
      'Responsive UI improvements',
    ],
    contribution:
      'Worked on product management, inventory-related features, batch imports, stock transfers, responsive UI improvements, admin workflows, and live frontend updates.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'Tailwind CSS'],
    liveUrl: 'https://jodo-tau.vercel.app',
    githubUrl: null, // set a real URL or leave null
    image: '/images/jodo-banner.png',     // real frontend banner from Jodo
    previewImage: '/images/jodo-home.png',
    featured: true,
  },
  {
    id: 2,
    title: 'TARINI – Jewellery E-commerce Marketplace',
    description:
      'A responsive jewellery marketplace where vendors can list products and customers can browse and shop through an elegant online shopping experience.',
    features: [
      'Product listings',
      'Category browsing',
      'Product details',
      'Wishlist',
      'Shopping cart experience',
      'Premium shopping interface',
      'Responsive design',
    ],
    contribution:
      'Worked on product listings, category browsing, product details, wishlist, cart experience, and premium frontend improvements.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API'],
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
    description:
      'An enterprise banking application supporting Central Know Your Customer (CKYC) operations and customer onboarding workflows.',
    features: [
      'Customer onboarding',
      'PAN verification',
      'eKYC processing',
      'OVD validation',
      'CKYC registration',
      'Secure file validation',
      'SFTP integrations',
      'Batch processing',
      'Database query optimisation',
      'Production issue resolution',
    ],
    contribution:
      'Developed and maintained CKYC modules, supported secure data exchange, worked on database query optimisation, handled batch processing, and resolved production issues.',
    tech: ['VB.NET', 'ASP.NET', '.NET Framework', 'Oracle Database', 'Windows Services', 'SFTP'],
    liveUrl: null,  // enterprise project — no public demo
    githubUrl: null,
    image: null,
    featured: true,
    isEnterprise: true,
  },
];

export default projects;
