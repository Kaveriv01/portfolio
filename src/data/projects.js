// src/data/projects.js
const projects = [
  {
    id: 1,
    slug: 'jodo',
    title: 'JODO – E-commerce & Inventory Platform',
    shortName: 'Jodo',
    category: 'MERN Stack / E-commerce',
    filterGroup: 'Full Stack',
    bentoSpan: 'lg:col-span-7',
    shortDescription:
      'MERN-based e-commerce and operations platform supporting product management, multi-branch inventory tracking, batch imports, and live admin workflows.',
    description:
      'A MERN-based e-commerce and operations platform designed to support product management, inventory tracking, and business operations.',
    problemSolved:
      'Fragmented retail operations leading to stockouts, manual inventory updates across physical branches, and slow order dispatching.',
    solution:
      'Engineered an integrated commerce platform supporting automated low-stock alerts, inter-branch stock transfers, batch CSV imports, and reactive admin order workflows.',
    features: [
      'Product management & catalog builder',
      'Multi-branch inventory tracking & stock reservations',
      'Batch product imports via CSV/Excel',
      'Inter-branch stock transfers with status tracking',
      'Low-stock alerts & automated notifications',
      'Executive admin workflows with live frontend updates',
    ],
    contribution:
      'Worked on product management, inventory-related features, batch imports, stock transfers, responsive UI improvements, admin workflows, and live frontend updates.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'Tailwind CSS'],
    liveUrl: 'https://jodo-tau.vercel.app/shop',
    domainLabel: 'jodo-tau.vercel.app/shop',
    githubUrl: null,
    image: '/images/jodo-home.png',
    previewImage: '/images/jodo-banner.png',
    featured: true,
  },
  {
    id: 2,
    slug: 'tarini',
    title: 'TARINI – Jewellery E-commerce Marketplace',
    shortName: 'Tarini',
    category: 'Luxury E-commerce / Marketplace',
    filterGroup: 'E-commerce',
    bentoSpan: 'lg:col-span-5',
    shortDescription:
      'Responsive jewellery marketplace where vendors list curated pieces and customers browse collections with wishlist and cart interactions.',
    description:
      'A responsive jewellery marketplace where vendors can list products and customers can browse and shop through an elegant online shopping experience.',
    problemSolved:
      'Traditional jewellery storefronts often struggle with slow navigation across intricate product variations and clunky mobile shopping flows.',
    solution:
      'Built a clean, responsive digital storefront with categorized browsing, detailed product views, interactive wishlist drawers, and streamlined shopping cart states.',
    features: [
      'Curated product listings with high-resolution imagery',
      'Category browsing across rings, necklaces, earrings & bracelets',
      'Detailed product specifications & variant views',
      'Interactive wishlist & persistent shopping cart',
      'Mobile-first responsive shopping interface',
    ],
    contribution:
      'Worked on product listings, category browsing, product details, wishlist, cart experience, and premium frontend improvements.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'Tailwind CSS'],
    liveUrl: 'https://tarini.vercel.app',
    domainLabel: 'tarini.vercel.app',
    githubUrl: null,
    image: '/images/tarini-hero.png',
    previewImage: '/images/tarini-banner.png',
    featured: true,
  },
  {
    id: 3,
    slug: 'biglands-solutions',
    title: 'BigLands Solutions',
    shortName: 'BigLands Solutions',
    category: 'Business & Digital Solutions',
    filterGroup: 'E-commerce',
    bentoSpan: 'lg:col-span-4',
    shortDescription:
      'Conversion-focused corporate web platform designed to showcase digital services, brand credibility, and client inquiry workflows.',
    description:
      'A modern business website built for BigLands Solutions to present service offerings cleanly, establish trust, and convert visitor traffic into qualified business inquiries.',
    problemSolved:
      'Businesses need a fast, structured digital presence that clearly communicates services and guides prospective clients directly into consultation inquiries.',
    solution:
      'Designed and structured responsive landing pages, clear service breakdowns, mobile-optimized navigation, and direct lead-capture touchpoints.',
    features: [
      'Responsive business landing page architecture',
      'Structured service & capability presentation',
      'Conversion-oriented call-to-action flows',
      'Cross-device layout & SEO-friendly markup',
    ],
    contribution:
      'Designed and developed responsive frontend layouts, service showcase sections, navigation structure, and client inquiry flows.',
    tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design'],
    liveUrl: 'https://biglandssolutions.com',
    domainLabel: 'biglandssolutions.com',
    githubUrl: null,
    image: null,
    previewImage: null,
    mockupVariant: 'business',
    featured: true,
  },
  {
    id: 4,
    slug: 'ckyc-application',
    title: 'CKYC Application',
    shortName: 'CKYC Banking App',
    company: 'MISCOT System Pvt. Ltd.',
    category: 'Enterprise Banking / FinTech',
    filterGroup: 'Enterprise',
    bentoSpan: 'lg:col-span-4',
    shortDescription:
      'Enterprise banking platform powering Central Know Your Customer (CKYC) compliance, customer onboarding, eKYC/OVD validation, and SFTP batch processing.',
    description:
      'An enterprise banking application supporting Central Know Your Customer (CKYC) operations and regulated customer onboarding workflows.',
    problemSolved:
      'High-volume banking compliance demands accurate identity verification, reliable batch file processing, and fast Oracle database operations with strict auditability.',
    solution:
      'Developed and maintained modular .NET and Oracle components handling PAN verification, eKYC processing, OVD validation, SFTP data exchange, and Windows Services batch jobs.',
    features: [
      'Customer onboarding & CKYC registration workflows',
      'PAN verification, eKYC processing & OVD validation',
      'Secure file validation & automated SFTP integrations',
      'Windows Services batch processing pipelines',
      'Oracle Database query optimization & production support',
    ],
    contribution:
      'Developed and maintained CKYC modules, implemented customer onboarding workflows, supported secure data exchange via SFTP, optimized Oracle queries, and resolved production issues.',
    tech: ['VB.NET', 'ASP.NET', '.NET Framework', 'Oracle Database', 'SQL', 'Windows Services', 'SFTP'],
    liveUrl: null,
    domainLabel: 'Internal Banking System',
    githubUrl: null,
    image: null,
    previewImage: null,
    mockupVariant: 'enterprise',
    isEnterprise: true,
    featured: true,
  },
  {
    id: 5,
    slug: 'college-prediction-system',
    title: 'College Prediction System',
    shortName: 'College Prediction',
    category: 'Full Stack / EdTech',
    filterGroup: 'Full Stack',
    bentoSpan: 'lg:col-span-4',
    shortDescription:
      'Data-driven web application helping students evaluate eligible colleges and branches based on entrance scores, category criteria, and cutoff trends.',
    description:
      'An interactive academic decision-support application enabling prospective engineering students to filter and predict eligible colleges using exam rank/score inputs and historical cutoff data.',
    problemSolved:
      'Navigating admission counseling across hundreds of institutions and reservation categories manually is overwhelming and error-prone for students.',
    solution:
      'Built an intuitive multi-filter search and prediction workflow that matches student scores, category, and branch preferences against structured college cutoff records.',
    features: [
      'Score / percentile & reservation category input filtering',
      'Branch, city, and institution preference matching',
      'Structured cutoff comparison & shortlisted college view',
      'Responsive dashboard designed for mobile and desktop use',
    ],
    contribution:
      'Built the interactive prediction interface, cutoff filtering logic, database query structure, and responsive results presentation.',
    tech: ['React.js', 'JavaScript', 'Node.js', 'SQL / Database', 'Tailwind CSS'],
    liveUrl: null,
    domainLabel: 'Academic Web Application',
    githubUrl: null,
    image: null,
    previewImage: null,
    mockupVariant: 'analytics',
    featured: true,
  },
  {
    id: 6,
    slug: 'venzowood-crm',
    title: 'Venzo Wood CRM – Operations & Order Tracking Platform',
    shortName: 'Venzo Wood CRM',
    category: 'Full Stack CRM / Operations',
    filterGroup: 'Full Stack',
    bentoSpan: 'lg:col-span-12',
    shortDescription:
      'Full-stack CRM and production management platform with automated QR generation, order tracking pipelines, client onboarding, and live analytics.',
    description:
      'A comprehensive Full Stack CRM and operations management web platform built for custom wood & veneer manufacturing, quotation workflows, and live order tracking.',
    problemSolved:
      'Disjointed communication between sales teams, manufacturing units, and clients leading to slow order tracking and manual quotation/QR label preparation.',
    solution:
      'Built a cloud-connected CRM featuring interactive order tracking pipelines, automated dynamic QR code generation, client database management, and executive dashboards.',
    features: [
      'Interactive order pipeline & status tracking',
      'Automated dynamic QR code label & certificate generator',
      'Client onboarding, quotations & database management',
      'Role-based dashboards & mobile-responsive UI',
      'MongoDB & Supabase cloud integration with REST APIs',
    ],
    contribution:
      'Designed and developed full-stack features including order tracking pipelines, automated QR code generation, client database management, responsive UI dashboards, and REST API integrations.',
    tech: ['Next.js', 'React.js', 'Node.js', 'MongoDB', 'Supabase', 'Tailwind CSS', 'REST API'],
    liveUrl: 'https://venzowoodcrm.vercel.app/',
    domainLabel: 'venzowoodcrm.vercel.app',
    githubUrl: null,
    image: '/images/venzo-banner.png',
    previewImage: '/images/venzowood-logo.png',
    featured: true,
  },
];

export default projects;
