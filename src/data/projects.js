// Project showcase data for the Digital Universe portfolio.
// Add real URLs to `github` and `live` when ready (leave empty '' if not published yet).
// To use a real screenshot, place it in /public/projects/ and set `image: '/projects/your-file.png'`.

export const projects = [
  {
    id: 'mobilex',
    number: '01',
    category: 'E-Commerce Platform',
    status: 'Featured Build',
    accent: 'blue',
    title: 'MobileX',
    subtitle: 'Curated mobile accessories storefront',
    description:
      'A modern mobile accessories e-commerce web application engineered for fast product discovery, seamless cart management, and end-to-end order checkout.',
    problem: 'Shoppers need a quick way to find the right mobile accessories and complete an order without losing cart state along the way.',
    architecture: 'A React storefront communicates with a Node.js and Express REST API. MongoDB stores the product catalog, inventory, and order records; the UI owns discovery and cart interactions.',
    highlights: [
      'Filterable catalog for cases, audio, chargers, and wearables',
      'Persistent shopping cart, quantity controls, and order summary',
      'Full-stack product inventory and order API architecture',
    ],
    tags: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/search?q=MobileX+user%3Ahaarish&type=repositories',
    live: '',
    image: '',
    isPlaceholder: false,
  },
  {
    id: 'garbage-collection',
    number: '02',
    category: 'Civic Tech · MERN Stack',
    status: 'Full-Stack System',
    accent: 'cyan',
    title: 'Online Garbage Collection System',
    subtitle: 'Smart reporting & collection dispatch platform',
    description:
      'A role-based collection platform that connects citizens, field collectors, and administrators through a shared pickup request and dispatch workflow.',
    problem: 'Pickup requests, field assignments, and collection progress need a shared workflow that is clear to citizens, collectors, and administrators.',
    architecture: 'A React client presents role-specific views over a Node.js and Express API. MongoDB stores request and assignment data, while API routes coordinate status changes between the three roles.',
    highlights: [
      'Citizen portal to submit pickup requests and report collection locations',
      'Collector workspace to review assignments and update pickup status',
      'Admin dashboard to assign work, manage zones, and monitor completion',
    ],
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'REST API', 'Role-Based Access'],
    github: 'https://github.com/search?q=Online+Garbage+Collection+System+user%3Ahaarish&type=repositories',
    live: '',
    image: '',
    isPlaceholder: false,
  },
  {
    id: 'inventory-control',
    number: '03',
    category: 'Full-Stack MERN',
    status: 'Product Workflow',
    accent: 'violet',
    title: 'Inventory & Order Console',
    subtitle: 'A stock-aware workflow for growing storefronts',
    description:
      'A full-stack commerce operations concept for keeping product inventory and customer orders in one place, with clear status transitions from checkout through fulfillment.',
    problem: 'Store teams need a single view of stock and order progress so they can catch inventory gaps before orders move into fulfillment.',
    architecture: 'A React operations interface uses an Express API on Node.js to manage inventory and order state in MongoDB, keeping product records separate from fulfillment status updates.',
    highlights: [
      'Product and stock management with searchable catalog views',
      'Order lifecycle states for review, packing, and fulfillment',
      'Separate customer-facing purchase flow and staff operations views',
    ],
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT', 'REST API'],
    github: 'https://github.com/search?q=inventory+order+console+user%3Ahaarish&type=repositories',
    live: '',
    image: '',
    isPlaceholder: false,
  },
]
