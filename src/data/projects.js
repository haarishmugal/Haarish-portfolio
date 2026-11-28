// Project details are framed from the resume. Add a direct repository or demo URL when available.
export const projects = [
  {
    id: 'garbage-collection',
    number: '01',
    category: 'Civic Tech · MERN Stack',
    status: 'Featured Project',
    accent: 'cyan',
    title: 'Online Garbage Collection System',
    subtitle: 'Role-based waste reporting and collection management',
    description:
      'A full-stack web application for efficient waste collection and management, connecting citizens, collectors, and administrators through a shared task workflow.',
    problem:
      'Communities need a clear way to report garbage issues, assign collection work, and monitor progress across citizens, field collectors, and administrators.',
    architecture:
      'A responsive React and Tailwind CSS interface connects to RESTful APIs built with Node.js and Express.js. MongoDB stores and manages application data, while role-based access separates Citizen, Collector, and Admin workflows.',
    highlights: [
      'Citizens report garbage issues with location and waste details',
      'Collectors receive assigned tasks and track collection progress',
      'Admins manage users, monitor tasks, and review system analytics',
    ],
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'REST APIs'],
    github: 'https://github.com/search?q=Online+Garbage+Collection+System+user%3Ahaarishmugal&type=repositories',
    live: '',
    image: '',
    isPlaceholder: false,
  },
]
