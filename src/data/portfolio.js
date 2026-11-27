export const PROFILE = {
  name: 'Aaron Serrano',
  handle: 'NewblyAaron',
  role: 'Full Stack & Backend Engineer',
  location: 'Daraga, Albay, Philippines',
  email: 'amserrano1337@gmail.com',
  github: 'https://github.com/NewblyAaron',
  linkedin: 'https://linkedin.com/in/newblyaaron',
  photo: '/profile.jpg',
  summary:
    'Adaptable Full Stack Software Engineer with a strong track record of rapidly mastering new tech stacks and production environments. Experienced in building secure web applications, designing relational databases, and utilizing AI development tools to accelerate feature delivery and test coverage.',
  highlights: [
    'Ruby on Rails, Laravel (PHP), Go, Python, Kotlin, React & TypeScript',
    'PostgreSQL, MySQL, SQLite & REST API design',
    'AI integration & workflow automation (Botpress, Docling, Antigravity IDE)',
  ],
}

export const SKILLS = [
  {
    group: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Ruby', 'PHP', 'Go', 'SQL', 'Kotlin', 'Java', 'Dart', 'Python', 'HTML/CSS'],
  },
  {
    group: 'Frameworks & Libraries',
    items: ['Ruby on Rails', 'Laravel', 'React', 'Tailwind CSS', 'Node.js', 'Flutter', 'RSpec', 'Room', 'Supabase'],
  },
  {
    group: 'Databases & Tools',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'Firebase', 'Git', 'Docker', 'GitHub', 'GitLab', 'Google Antigravity'],
  },
]

export const EXPERIENCE = [
  {
    role: 'HubSpot CMS & CRM Systems Developer',
    company: 'Freelance',
    location: 'Remote',
    period: 'Jul. 2025 – Present',
    bullets: [
      'Engineered an enterprise Salesforce-to-HubSpot data migration across 5 core CRM objects, achieving a 98%+ field accuracy rate against contractual SOW thresholds upon UAT completion.',
      'Architected automated multi-object backfill and sync workflows with conditional branching to normalize legacy data into native HubSpot properties with zero downtime.',
      'Spearheaded end-to-end CMS migrations and built reusable custom modules on HubSpot Content Hub with scalable URL redirects to preserve SEO equity.',
    ],
  },
  {
    role: 'Backend Engineer Associate',
    company: 'Nueca Technologies Inc.',
    location: 'Naga, Camarines Sur',
    period: 'Mar. 2026 – Sep. 2026',
    bullets: [
      'Built a mini e-commerce platform using Ruby on Rails and PostgreSQL enforcing Separation of Concerns via Form, Query, and Service Objects.',
      'Architected a zero-downtime backend refactor for SalesWiz, replacing the Branch model with a flexible Pricelist domain while maintaining strict backwards compatibility.',
      'Authored RSpec unit tests using Given-When-Then and accelerated onboarding and test suite generation via custom AI agent instructions in Antigravity IDE.',
    ],
  },
  {
    role: 'API Developer',
    company: 'Bellesoft Systems Inc.',
    location: 'Alabang, Muntinlupa, NCR',
    period: 'Nov. 2025 – Feb. 2026',
    bullets: [
      'Developed and maintained RESTful API endpoints for hotel operations using Laravel (PHP).',
      'Led design and implementation of PBX system integration using a Go-based desktop application built with Wails.',
      'Refactored backend pagination logic into a reusable abstraction, improving consistency across API endpoints.',
    ],
  },
  {
    role: 'IT & AI Support Specialist',
    company: 'PANDR Outsourcing',
    location: 'Legazpi, Albay',
    period: 'Sep. 2025 – Nov. 2025',
    bullets: [
      'Built an AI-powered Level 0 customer support chatbot using Botpress with structured knowledge base integrations.',
      'Processed internal client documentation into clean, structured HTML using Python and Docling for accurate bot retrieval.',
    ],
  },
  {
    role: 'Android Developer Intern',
    company: 'Nueca Technologies Inc.',
    location: 'Naga, Camarines Sur',
    period: 'Aug. 2024 – Dec. 2024',
    bullets: [
      'Implemented RESTful API synchronization and offline Room (SQLite) persistence using MVVM/MVP and Dagger/Hilt dependency injection.',
      'Configured GitLab CI/CD pipelines for automated linting, testing, and deployment, cutting manual deployment time by 50%.',
    ],
  },
  {
    role: 'Volunteer Backend Developer',
    company: 'Ateneo ICT Center',
    location: 'Naga, Camarines Sur',
    period: 'Jan. 2024 – May 2024',
    bullets: [
      'Contributed to an admin system using Flutter and Supabase with role-based access controls and Supabase Auth.',
    ],
  },
]

export const PROJECT_CATEGORIES = ['All', 'Web', 'Backend / OSS', 'Mobile', 'Other']

export const PROJECTS = [
  {
    title: 'Caffe Kat - Miniventory',
    category: 'Web',
    period: 'Aug. 2026 – Present',
    image: '/projects/caffe-kat-logo.png',
    imageFit: 'contain',
    stack: ['Rails 8', 'React 19', 'TypeScript', 'Inertia.js', 'Tailwind CSS', 'SQLite'],
    description:
      'Full-stack inventory tracking web app with TanStack Table multi-column filtering, batch action bar, transactional CSV import with error preview, PaperTrail audit logs, and Pundit RBAC.',
    url: 'https://github.com/NewblyAaron',
  },
  {
    title: 'nueca-rails-interfaces',
    category: 'Backend / OSS',
    period: 'Jun. 2026 · Contributor',
    stack: ['Ruby', 'Rails', 'ActiveRecord', 'RSpec'],
    description:
      'Implemented V2 query interface decoupling pagination from Rails query execution, with adapters for WillPaginate, Kaminari, and Pagy plus regression test coverage.',
    url: 'https://github.com/tieeeeen1994/nueca-rails-interfaces',
  },
  {
    title: 'CamYomi',
    category: 'Mobile',
    period: 'Aug. 2024 – Dec. 2024',
    image: '/projects/camyomi.jpg',
    stack: ['Kotlin', 'Room (SQLite)', 'Python', 'GitLab CI/CD', 'Firebase'],
    description:
      'Native Android Japanese learning app using OCR to extract text from images and map recognized words to a local JMDict-based SQLite dictionary for offline lookup.',
    url: 'https://github.com/NewblyAaron/CamYomi',
  },
  {
    title: 'Embutido Tracker',
    category: 'Mobile',
    period: 'Jul. 2025 – Aug. 2025',
    image: '/projects/embutido.jpg',
    stack: ['Flutter', 'Dart', 'Supabase', 'Provider'],
    description:
      'Cross-platform tracker with Supabase authentication, session handling, repository-backed profile & avatar services, and unit-tested view models.',
    url: 'https://github.com/NewblyAaron/embutido_tracker',
  },
  {
    title: 'A-Check & A-Check Web',
    category: ['Mobile', 'Web'],
    period: 'Jun. 2023 – Dec. 2023',
    image: '/projects/a-check.png',
    stack: ['Flutter', 'Dart', 'Firebase', 'MobileFaceNet'],
    description:
      'Offline-first attendance management system featuring MobileFaceNet facial recognition on mobile and a responsive admin dashboard on web.',
    url: 'https://github.com/ADNU2023-IT-Capstone/A-Check',
  },
  {
    title: 'Nuecagram',
    category: 'Backend / OSS',
    period: 'Nov. 2024 · Contributor',
    stack: ['Kotlin', 'Ktor', 'PostgreSQL', 'Telegram Bot API'],
    description:
      'Added webhook request queuing, message lifecycle updates, DI-based handler refactoring, and Manila timezone alignment for GitLab pipeline notifications.',
    url: 'https://github.com/raquezha/nuecagram',
  },
  {
    title: 'lefthook_dart',
    category: 'Backend / OSS',
    period: 'Aug. 2025 · Contributor',
    stack: ['Dart', 'Git Hooks', 'Windows'],
    description:
      'Added Windows support and cross-platform path/command handling to the Dart wrapper for Lefthook Git hooks.',
    url: 'https://github.com/idNoRD/lefthook_dart',
  },
  {
    title: 'Keychron K8 Pro Firmware',
    category: 'Other',
    period: 'Sep. 2025',
    stack: ['QMK', 'C', 'C++', 'AVR'],
    description:
      'Custom QMK keymap, layer layout, macro shortcuts, and lighting profiles tailored for daily coding and productivity.',
    url: 'https://github.com/NewblyAaron/qmk_firmware/tree/2025q3-k8pro',
  },
  {
    title: 'turn-based_game_dev',
    category: 'Other',
    period: 'Mar. 2026',
    image: '/projects/turn-based-game-dev.png',
    stack: ['Lua', 'Rojo', 'Roblox Studio'],
    description:
      'Turn-based combat loop with action selection, enemy turns, encounter state transitions, and reusable party/enemy UI systems.',
    url: 'https://www.roblox.com/games/4748621689/turn-based-game-dev',
  },
  {
    title: 'FabLab Appointment System',
    category: 'Web',
    period: 'Oct. 2022 – Dec. 2022',
    stack: ['Ruby on Rails 7', 'JavaFX', 'HTML/CSS', 'Bootstrap'],
    description:
      'Led a team to replace a manual Google Forms scheduling workflow with a Rails 7 backend and JavaFX administrative desktop client.',
    url: 'https://github.com/JiAlbano/FabLab-Web-Db',
  },
]

export const EDUCATION = {
  school: 'Ateneo de Naga University',
  degree: 'Bachelor of Science in Information Technology',
  period: 'Jul. 2020 – Jun. 2025',
  location: 'Naga, Camarines Sur',
}
