/* All content verified against Alaa's Full-Stack .NET CV (Dec 2026)
   plus his own corrections: no UI/UX claims, no skill ratings,
   Docker basic only, project tags corrected per project. */

export const profile = {
  tagline:
    'I build end-to-end web applications — scalable ASP.NET Core APIs and SQL Server data layers behind responsive interfaces.',
  about: [
    'Backend engineering is my core: C#, ASP.NET Core Web API, Entity Framework Core and SQL Server, with JWT authentication and role-based authorization. I design normalized relational databases and RESTful APIs that stay predictable as a product grows.',
    'On the frontend I trained formally at the National Telecommunication Institute (NTI) — HTML5, CSS3, Bootstrap 5 and JavaScript (ES6+) — and I gained practical team experience at AfaaqWare, shipping features through Git/GitHub workflows.',
  ],
  portrait: 'images/portrait.jpg',
  logo: 'images/logo.png',
  cvUrl: './Alaa_Mostafa_Zedan_CV.pdf',
}

export const skillGroups = [
  {
    title: 'Backend (.NET)',
    note: 'My core',
    skills: [
      'C#',
      'ASP.NET Core Web API',
      'Entity Framework Core',
      'SQL Server',
      'LINQ',
      'RESTful APIs',
      'JWT Authentication',
      'Role-Based Authorization',
    ],
  },
  {
    title: 'Frontend',
    note: 'NTI trained',
    skills: [
      'HTML5',
      'CSS3',
      'Bootstrap 5',
      'JavaScript (ES6+)',
      'Responsive Web Design',
      'Async API Consumption',
    ],
  },
  {
    title: 'Architecture & Tools',
    note: 'How I work',
    skills: [
      'Clean Architecture',
      'SOLID Principles',
      'OOP',
      'Git & GitHub',
      'Postman',
      'Swagger / OpenAPI',
    ],
  },
]

/* Listed honestly as familiar-with, not a core skill. */
export const familiarWith = ['Docker (fundamentals)', 'Claude Code (AI-assisted development)']

export interface Project {
  id: string
  title: string
  context: string
  description: string
  stack: string[]
  liveUrl?: string
  repoUrl?: string
  image?: string
}

export const projects: Project[] = [
  {
    id: 'sonora',
    title: 'Sonora',
    context: 'Personal product — live',
    description:
      'A world shaped by sound. A cinematic soundscape experience where you choose the atmosphere you live and work inside — layered natural sounds, signature mixes, fullscreen scenes and a flip-clock focus timer.',
    stack: ['Web Audio', 'GSAP', 'Lenis', 'Tailwind CSS'],
    liveUrl: 'https://sonora-ten-tau.vercel.app/',
    image: 'images/sonora.jpg',
  },
  {
    id: 'coffee',
    title: 'COFFEE',
    context: 'Personal brand site — live',
    description:
      'Slow down. Brew deeper. A dark, cinematic brand experience built around coffee as a deliberate pause — a steam-reactive hero, a roast journey, and brew rituals with calm step-by-step timers.',
    stack: ['GSAP', 'Lenis', 'Tailwind CSS', 'Canvas'],
    liveUrl: 'https://bunn-delta.vercel.app/',
    image: 'images/coffee.jpg',
  },
  {
    id: 'smart-university',
    title: 'Smart University System',
    context: 'Independent project',
    description:
      'A university management platform automating student registration, course scheduling and faculty workflows, built on RESTful backend APIs with role-based access control for students, faculty and administrators.',
    stack: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'SQL Server'],
    repoUrl: 'https://github.com/3laamostafa/university-management-system_coffee',
  },
  {
    id: 'event-management',
    title: 'Event Management System',
    context: 'AfaaqWare — software development training',
    description:
      'End-to-end features for event creation, scheduling and attendee registration, developed with clean code standards and collaborative Git/GitHub team workflows.',
    stack: ['C#', 'ASP.NET Core', 'SQL Server', 'Git / GitHub'],
  },
  {
    id: 'habitrack',
    title: 'HabitRack',
    context: 'NTI — frontend intensive track',
    description:
      'A responsive habit-tracking web application for organizing daily routines, tracking progress streaks and managing personal goals.',
    stack: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript (ES6+)'],
    liveUrl: 'https://distorver.github.io/HabitRack/',
    repoUrl: 'https://github.com/3laamostafa/HabitRack',
  },
]

export const experience = [
  {
    role: 'Software Development Trainee — Event Management System',
    org: 'AfaaqWare',
    points: [
      'Developed end-to-end features covering event creation, scheduling and attendee registration.',
      'Worked with clean code standards and Git/GitHub team workflows.',
    ],
  },
  {
    role: 'Frontend Web Development Trainee — HabitRack',
    org: 'National Telecommunication Institute (NTI)',
    points: [
      'Engineered a responsive habit-tracking application for daily routines, streaks and personal goals.',
      'Formal training in HTML5, CSS3, Bootstrap 5 and JavaScript (ES6+).',
    ],
  },
  {
    role: 'Independent Project — Smart University System',
    org: 'Self-directed .NET project',
    points: [
      'Architected a university management platform with ASP.NET Core, EF Core and SQL Server.',
      'Built RESTful APIs with role-based access control.',
    ],
  },
]

export const education = {
  degree: 'Bachelor of Science (B.Sc.)',
  org: 'Faculty of Science, Benha University',
  courses:
    '.NET Backend Development (self-study) · Frontend Web Development Track (NTI) · Software Development Training (AfaaqWare)',
  languages: 'Arabic (native) · English (professional working proficiency)',
}

export const contact = {
  email: '3laa.m.zedan@gmail.com',
  phoneDisplay: '+20 109 550 5127',
  phoneHref: 'tel:+201095505127',
  linkedin: 'https://www.linkedin.com/in/3laa-zedan-29b547361',
  github: 'https://github.com/3laamostafa',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const
