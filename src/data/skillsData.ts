import { type TabGroup } from '@/components/ui/tabs/Tabs.types'

import chatgptIcon from '@/assets/technologies-icons/chatgpt-icon.svg'
import cssIcon from '@/assets/technologies-icons/css-icon.svg'
import expressjsIcon from '@/assets/technologies-icons/expressjs-icon.svg'
import figmaIcon from '@/assets/technologies-icons/figma-icon.svg'
import gitIcon from '@/assets/technologies-icons/git-icon.svg'
import githubCopilotIcon from '@/assets/technologies-icons/github-copilot-icon.svg'
import html5Icon from '@/assets/technologies-icons/html5-icon.svg'
import javascriptIcon from '@/assets/technologies-icons/javascript-icon.svg'
import jestIcon from '@/assets/technologies-icons/jest-icon.svg'
import jiraIcon from '@/assets/technologies-icons/jira-icon.svg'
import mongodbIcon from '@/assets/technologies-icons/mongodb-icon.svg'
import nextjsIcon from '@/assets/technologies-icons/nextjs-icon.svg'
import nodejsIcon from '@/assets/technologies-icons/nodejs-icon.svg'
import postgresqlIcon from '@/assets/technologies-icons/postgresql-icon.svg'
import postmanIcon from '@/assets/technologies-icons/postman-icon.svg'
import reactIcon from '@/assets/technologies-icons/reactjs-icon.svg'
import tailwindIcon from '@/assets/technologies-icons/tailwindcss-icon.svg'
import typescriptIcon from '@/assets/technologies-icons/typescriptlang-icon.svg'

export const skillsData: TabGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    contentOfTab: [
      { label: 'React', icon: reactIcon },
      { label: 'TypeScript', icon: typescriptIcon },
      { label: 'JavaScript', icon: javascriptIcon },
      { label: 'Next.js', icon: nextjsIcon },
      { label: 'HTML5', icon: html5Icon },
      { label: 'CSS', icon: cssIcon },
      { label: 'Tailwind', icon: tailwindIcon },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    contentOfTab: [
      { label: 'Node.js', icon: nodejsIcon },
      { label: 'Express.js', icon: expressjsIcon },
      { label: 'MongoDB', icon: mongodbIcon },
      { label: 'PostgreSQL', icon: postgresqlIcon },
    ],
  },
  {
    id: 'tools',
    label: 'Інструменти',
    contentOfTab: [
      { label: 'Git', icon: gitIcon },
      { label: 'Figma', icon: figmaIcon },
      { label: 'Jest', icon: jestIcon },
      { label: 'Postman', icon: postmanIcon },
      { label: 'ChatGPT', icon: chatgptIcon },
      { label: 'GitHub Copilot', icon: githubCopilotIcon },
      { label: 'Jira', icon: jiraIcon },
    ],
  },
]
