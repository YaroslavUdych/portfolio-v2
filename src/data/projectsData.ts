import chatImg from '@/assets/projects/chat-img.webp'
import dashboardImg from '@/assets/projects/dashboard-img.webp'
import nodesMonitorImg from '@/assets/projects/nodes-motitor-img.webp'
import portfolioImg from '@/assets/projects/portfolio-img.webp'
import translatorImg from '@/assets/projects/translator-img.webp'

export const projectsData = [
  {
    id: 'dashboard-crm',
    name: 'Dashboard-CRM',
    githubLink: 'https://github.com/YaroslavUdych/dashboard-crm',
    liveLink: 'https://momentum-app.fun/',
    image: dashboardImg,
    technologies: [
      'React',
      'TypeScript',
      'Redux Toolkit',
      'RTK Query',
      'SCSS',
      'Vitest & RTL',
      'Node.js',
      'Express.js',
      'PostgreSQL',
    ],
  },
  {
    id: 'nodes-monitor',
    name: 'Nodes Monitor (Fullstack monitoring dashboard)',
    githubLink: 'https://github.com/YaroslavUdych/nodes-monitor',
    liveLink: null,
    image: nodesMonitorImg,
    technologies: ['React', 'Vite', 'TypeScript', 'TailwindCSS', 'Node.js', 'Express.js', 'Docker', 'npm workspaces'],
  },
  {
    id: 'portfolio-v2',
    name: 'Portfolio v2',
    githubLink: 'https://github.com/YaroslavUdych/portfolio-v2',
    liveLink: null,
    image: portfolioImg,
    technologies: ['React', 'TypeScript', 'CSS', 'Vitest'],
  },
  {
    id: 'chat-app',
    name: 'Chat App',
    githubLink: 'https://github.com/YaroslavUdych/chat-app',
    liveLink: 'https://yaroslavudych.github.io/chat-app/',
    image: chatImg,
    technologies: ['React', 'JavaScript', 'SCSS', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    id: 'translation-app',
    name: 'Translation App',
    githubLink: 'https://github.com/YaroslavUdych/translator',
    liveLink: 'https://yaroslavudych.github.io/translator/',
    image: translatorImg,
    technologies: ['React', 'TypeScript', 'CSS', 'Node.js', 'Express.js'],
  },
]

export const workExperience = [
  {
    id: 'job-1',
    position: 'Frontend Developer',
    duration: '07.2024 - 10.2024',
    techstack: ['React', 'TypeScript', 'Redux Toolkit', 'Jest', 'RTL', 'CSS Modules', 'Git'],
  },
]
