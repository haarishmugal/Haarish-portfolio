// Ten resume-backed skills feed the two-ring interactive stack visualization.
export const stackLayers = ['All', 'Frontend', 'Backend', 'Database', 'Workflow']

export const stack = [
  { id: 'react', name: 'React.js', layer: 'Frontend', role: 'UI Library', accent: 'cyan', pairsWith: ['JavaScript', 'Tailwind CSS'], note: 'Build responsive application interfaces with reusable React components and state-driven views.' },
  { id: 'javascript', name: 'JavaScript', layer: 'Frontend', role: 'Programming Language', accent: 'violet', pairsWith: ['React.js', 'Node.js'], note: 'Use JavaScript (ES6+) across frontend interactions and backend application logic.' },
  { id: 'html5', name: 'HTML5', layer: 'Frontend', role: 'Markup', accent: 'blue', pairsWith: ['CSS3', 'React.js'], note: 'Structure accessible, semantic content for responsive web application interfaces.' },
  { id: 'css3', name: 'CSS3', layer: 'Frontend', role: 'Styling', accent: 'cyan', pairsWith: ['HTML5', 'Tailwind CSS'], note: 'Style responsive layouts and reusable interface components.' },
  { id: 'tailwind', name: 'Tailwind CSS', layer: 'Frontend', role: 'CSS Framework', accent: 'cyan', pairsWith: ['React.js', 'CSS3'], note: 'Build responsive interfaces with utility-based styling.' },
  { id: 'nodejs', name: 'Node.js', layer: 'Backend', role: 'JavaScript Runtime', accent: 'blue', pairsWith: ['Express.js', 'JavaScript'], note: 'Implement backend application features in JavaScript.' },
  { id: 'express', name: 'Express.js', layer: 'Backend', role: 'API Framework', accent: 'violet', pairsWith: ['Node.js', 'MongoDB', 'REST APIs'], note: 'Build RESTful API routes and backend functionality with Express.js.' },
  { id: 'mongodb', name: 'MongoDB', layer: 'Database', role: 'Document Database', accent: 'blue', pairsWith: ['Node.js', 'Express.js'], note: 'Manage application data and perform CRUD operations with MongoDB.' },
  { id: 'restapi', name: 'REST APIs', layer: 'Backend', role: 'API Integration', accent: 'cyan', pairsWith: ['Express.js', 'React.js'], note: 'Integrate REST APIs between user interfaces and backend services.' },
  { id: 'git', name: 'Git & GitHub', layer: 'Workflow', role: 'Version Control', accent: 'violet', pairsWith: ['JavaScript', 'React.js'], note: 'Collaborate with Git and GitHub as part of a team development workflow.' },
]
