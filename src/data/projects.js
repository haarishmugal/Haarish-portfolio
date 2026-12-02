// Project claims and links are based on the resume and public GitHub repositories.
export const projects = [
  {
    id: 'mobilex',
    number: '01',
    category: 'E-commerce | React',
    status: 'Public repo + live demo',
    role: 'Frontend Developer · Solo Build',
    timeline: 'Deployed on Vercel',
    architectureEvidence: 'Flow verified against the public repository.',
    architectureFlow: [
      { label: 'Storefront UI', detail: 'Browse product categories, product details, cart, and checkout pages.' },
      { label: 'Routes and cart state', detail: 'React Router handles pages; CartContext shares cart actions and totals.' },
      { label: 'Browser storage', detail: 'The cart is saved in localStorage. No backend or payment service is present.' },
    ],
    accent: 'blue',
    title: 'MobileX',
    subtitle: 'Mobile accessories storefront with cart and checkout flows',
    description:
      'A responsive storefront for browsing mobile accessories, viewing product details, managing a persistent cart, and completing a demo checkout flow.',
    problem:
      'A storefront needs clear product discovery and a connected path from browsing to product details, cart management, and checkout.',
    architecture:
      'A React single-page application uses React Router for product, cart, and checkout routes. Shared cart state is managed with React Context and persisted in localStorage. The repository contains no backend or payment integration; checkout is a client-side demonstration.',
    engineeringDecisions: [
      'Centralized cart mutations and totals inside CartContext to avoid prop drilling across catalog, detail, and checkout views.',
      'Persisted cart items in localStorage so user selections survive page reloads without requiring a backend database.',
      'Kept product filtering and route transitions responsive with Tailwind CSS and Vite bundling.',
    ],
    highlights: [
      'Browse product categories and open individual product detail pages',
      'Add items to the cart, adjust quantities, and retain cart state in localStorage',
      'Walk through a client-side checkout confirmation flow; no real order or payment is submitted',
    ],
    tags: ['React', 'React Router', 'Context API', 'localStorage', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/haarishmugal/mobilex',
    live: 'https://mobilex-pi.vercel.app',
    image: '',
    isPlaceholder: false,
  },
  {
    id: 'garbage-collection',
    number: '02',
    category: 'Civic Tech | MERN Stack',
    status: 'Resume-described',
    role: 'Full-Stack Developer · iMCA Project',
    timeline: 'MERN Stack Build',
    architectureEvidence: 'High-level flow summarized from the supplied resume; source code is not public.',
    architectureFlow: [
      { label: 'Role-based experiences', detail: 'Citizens report issues, collectors handle assigned tasks, and admins manage users and monitor work.' },
      { label: 'REST API', detail: 'The resume describes a Node.js and Express backend for the application workflows.' },
      { label: 'Application data', detail: 'MongoDB is listed in the resume as the project database.' },
    ],
    accent: 'cyan',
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
