// Project claims and links are based on the resume and public GitHub repositories.
export const projects = [
  {
    id: 'mobilex',
    number: '01',
    category: 'E-commerce | React',
    status: 'Live Demo',
    accent: 'blue',
    title: 'MobileX',
    subtitle: 'Mobile accessories storefront with cart and checkout flows',
    description:
      'A responsive storefront for browsing mobile accessories, viewing product details, managing a persistent cart, and completing a demo checkout flow.',
    problem:
      'A storefront needs clear product discovery and a connected path from browsing to product details, cart management, and checkout.',
    architecture:
      'A React single-page application uses React Router for product, cart, and checkout routes. Shared cart state is managed with React Context and persisted in localStorage. The repository contains no backend or payment integration; checkout is a client-side demonstration.',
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
    status: 'Resume Project',
    accent: 'cyan',
    title: 'Online Garbage Collection System',
    subtitle: 'Role-based waste reporting and collection management',
    description:
      'A full-stack web application for waste collection workflows, connecting citizens, collectors, and administrators through reporting, task assignment, and monitoring.',
    problem:
      'Communities need a clear way to report garbage issues, assign collection work, and monitor progress across citizens, field collectors, and administrators.',
    architecture:
      'The resume describes a MERN application with a React interface, Node.js and Express REST APIs, MongoDB data storage, and separate Citizen, Collector, and Admin workflows. The source repository is not currently linked from the public GitHub profile.',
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
