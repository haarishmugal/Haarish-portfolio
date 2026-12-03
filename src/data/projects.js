// Project claims and links are verified against the owner's resume and public GitHub repositories.
export const projects = [
  {
    id: 'zainab-seafoods',
    number: '01',
    category: 'B2B Export | Next.js & TypeScript',
    filterGroup: 'Full-Stack / API',
    status: 'Public repo + live demo',
    role: 'Full-Stack Developer · Client Build',
    timeline: 'Deployed on Vercel',
    architectureEvidence: 'Architecture and API routes verified against the public repository.',
    architectureFlow: [
      {
        label: 'Catalog & Product Routes',
        detail: 'Next.js App Router renders 39 export products across 4 categories with dynamic [slug] spec pages.',
      },
      {
        label: 'Catalog & Inquiry APIs',
        detail: 'GET /api/products filters by category and search; POST /api/inquiry validates buyer RFQs and issues reference IDs.',
      },
      {
        label: 'Data Ingestion',
        detail: 'A TypeScript ingestion script structures product specs, freezing grades, and packing metadata into JSON.',
      },
    ],
    accent: 'cyan',
    title: 'Zainab Seafoods',
    subtitle: 'B2B frozen seafood export catalog and quote inquiry platform',
    description:
      'A multi-page Next.js and TypeScript web platform for an EU & HACCP approved seafood exporter in Veraval, featuring a searchable 39-product catalog, compliance pages, and an export quote workflow.',
    problem:
      'International seafood buyers need clear technical specifications (scientific name, FAO area, freezing method, size grades, and packing) and a fast way to submit multi-product container inquiries.',
    architecture:
      'Built with Next.js 16 App Router, TypeScript, Tailwind CSS, and Framer Motion. Product data is served from structured JSON through lib/products.ts and GET /api/products, while export quote forms and product inquiry modals submit validated payloads to POST /api/inquiry.',
    engineeringDecisions: [
      'Used Next.js App Router with dynamic /products/[slug] pages so every marine product has dedicated technical specifications and SEO metadata.',
      'Built GET /api/products and POST /api/inquiry route handlers for live category counts, search filtering, and structured buyer reference IDs (ZSF-YYYY-XXXX).',
      'Added a Node.js TypeScript scraping script (scripts/scrape-products.ts) to normalize catalog attributes across Fin Fish, Cephalopods, Crustaceans, and Value-Added lines.',
    ],
    highlights: [
      'Search and filter 39 frozen seafood products across 4 categories with live category counts',
      'Inspect detailed product specs including freezing grade, glazing, MOQ, and container capacity',
      'Submit validated B2B export quote inquiries via modal or dedicated contact form API',
    ],
    tags: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Framer Motion', 'REST APIs'],
    github: 'https://github.com/haarishmugal/Zainab-seafoods',
    live: 'https://zainabseafoods.vercel.app',
    image: '',
    isPlaceholder: false,
  },
  {
    id: 'mobilex',
    number: '02',
    category: 'E-commerce | React & Serverless APIs',
    filterGroup: 'Full-Stack / API',
    status: 'Public repo + live demo',
    role: 'Full-Stack Developer · Solo Build',
    timeline: 'Deployed on Vercel',
    architectureEvidence: 'Storefront routes, serverless APIs, and pricing logic verified against the public repository.',
    architectureFlow: [
      {
        label: 'Storefront & Cart Context',
        detail: 'React Router handles catalog, detail, cart, and checkout views while CartContext persists items in localStorage.',
      },
      {
        label: 'Serverless Order & PIN APIs',
        detail: 'Vercel endpoints (/api/products, /api/pincode, /api/create-order) recompute totals server-side and check COD eligibility.',
      },
      {
        label: 'Razorpay Verification',
        detail: 'Supports Razorpay order creation and HMAC-SHA256 signature verification in /api/verify-payment with preview fallback.',
      },
    ],
    accent: 'blue',
    title: 'MobileX',
    subtitle: 'Mobile accessories storefront with serverless pricing and Razorpay flow',
    description:
      'A responsive e-commerce storefront featuring category filtering, persistent cart state, PIN code delivery checks, promo codes, server-verified order calculation, and Razorpay checkout integration.',
    problem:
      'A reliable storefront needs accurate client-side cart responsiveness paired with server-side price verification, delivery serviceability checks, and tamper-safe payment validation.',
    architecture:
      'A React + Vite SPA using React Router and Context API pairs with Vercel serverless functions (/api/products, /api/pincode, /api/create-order, /api/verify-payment). Order totals, promo discounts, shipping thresholds, COD fees, and GST breakdowns are recomputed server-side from catalog records before Razorpay HMAC-SHA256 verification.',
    engineeringDecisions: [
      'Recomputed order subtotals, promo discounts (MOBILE10 / SAVE150), ₹999 free-shipping thresholds, and 18% GST server-side in api/create-order.js to prevent client price tampering.',
      'Added PIN code serviceability validation (/api/pincode) to estimate delivery windows and restrict Cash on Delivery for remote zones.',
      'Implemented timing-safe HMAC-SHA256 signature checks in api/verify-payment.js for Razorpay payments with an automatic server-verified preview mode when gateway keys are absent.',
    ],
    highlights: [
      'Browse product categories, search/sort items, and manage a localStorage-persisted cart',
      'Validate 6-digit Indian PIN codes for delivery speed and COD vs. prepaid availability',
      'Create server-verified orders with promo codes and Razorpay signature verification',
    ],
    tags: ['React', 'React Router', 'Vercel API', 'Razorpay', 'Tailwind CSS', 'Vitest'],
    github: 'https://github.com/haarishmugal/mobilex',
    live: 'https://mobilex-pi.vercel.app',
    image: '',
    isPlaceholder: false,
  },
  {
    id: 'garbage-collection',
    number: '03',
    category: 'Civic Tech | MERN Stack',
    filterGroup: 'MERN',
    status: 'Resume-described',
    role: 'Full-Stack Developer · iMCA Project',
    timeline: 'MERN Stack Build',
    architectureEvidence: 'High-level flow summarized from the supplied resume; source code is not public.',
    architectureFlow: [
      {
        label: 'Role-based experiences',
        detail: 'Citizens report issues, collectors handle assigned tasks, and admins manage users and monitor work.',
      },
      {
        label: 'REST API',
        detail: 'The resume describes a Node.js and Express backend for the application workflows.',
      },
      {
        label: 'Application data',
        detail: 'MongoDB is listed in the resume as the project database.',
      },
    ],
    accent: 'violet',
    title: 'Online Garbage Collection System',
    subtitle: 'Role-based waste reporting and collection management',
    description:
      'A full-stack web application for waste collection workflows, connecting citizens, collectors, and administrators through reporting, task assignment, and monitoring.',
    problem:
      'Communities need a clear way to report garbage issues, assign collection work, and monitor progress across citizens, field collectors, and administrators.',
    architecture:
      'The resume describes a MERN application with a React interface, Node.js and Express REST APIs, MongoDB data storage, and separate Citizen, Collector, and Admin workflows. The source repository is not currently linked from the public GitHub profile.',
    engineeringDecisions: [
      'Separated Citizen, Collector, and Admin portals with role-based access so each user group sees only relevant actions.',
      'Structured Express.js REST endpoints and MongoDB persistence to track collection requests from submission through completion.',
      'Built an admin overview for user management, task assignment, and collection analytics using React.js and Tailwind CSS.',
    ],
    highlights: [
      'Citizens report garbage issues with location and waste details',
      'Collectors receive assigned tasks and track collection progress',
      'Admins manage users, monitor tasks, and review system analytics',
    ],
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'REST APIs'],
    github: '',
    live: '',
    image: '',
    isPlaceholder: false,
    linksNote: 'Repository and live demo are not publicly linked yet.',
  },
]
