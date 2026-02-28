# Portfolio v2

Production-ready personal portfolio built with **React 19**, **TypeScript**, and **Vite**.

Live demo: [webdevelop.cz](https://webdevelop.cz)

## Features

- Multilingual support (i18n) with automatic language detection
- Theme switcher (Light / Dark mode)
- Fully responsive layout
- Smooth animations with Framer Motion
- Form validation with React Hook Form
- Progressive Web App (PWA) support
- Lighthouse scores 95+ across all metrics
- Strict TypeScript configuration
- ESLint + Prettier code quality setup

## Performance

Measured using Google Lighthouse audits in Chrome DevTools:

- Performance: 95+
- Accessibility: 95+
- Best Practices: 100
- SEO: 100

Audits performed on production build.

## Tech Stack

### Core

- React 19
- TypeScript
- Vite

### Internationalization

- i18next
- react-i18next
- i18next-browser-languagedetector

### UI & UX

- Framer Motion
- Sonner (toasts)

### Forms

- React Hook Form

### PWA

- vite-plugin-pwa
- @vite-pwa/assets-generator

### Code Quality

- ESLint
- Prettier
- typescript-eslint

## Getting Started

1. Clone the repository

```bash
git clone https://github.com/YaroslavUdych/portfolio-v2
```

2. Navigate to the project directory

```bash
cd portfolio-v2
```

3. Install dependencies

```bash
npm install
```

4. Start the development server

```bash
npm run dev
```

## Project Structure

```
portfolio-v2/
│
├── public/                  # Static assets & PWA icons
│
├── scripts/                 # Custom build scripts
│
├── src/
│   ├── assets/              # Images and static resources
│   │
│   ├── components/
│   │   ├── forms/           # Form components
│   │   ├── layout/          # Layout structure (Header, Footer, etc.)
│   │   ├── sections/        # Page sections (Hero, Projects, Skills, etc.)
│   │   └── ui/              # Reusable UI components
│   │
│   ├── data/                # Static data sources
│   │
│   ├── hooks/               # Custom React hooks
│   │
│   ├── i18n/                # i18n configuration
│   ├── locales/             # Translation files
│   │
│   ├── styles/              # Global styles & themes
│   │
│   ├── types/               # TypeScript types
│   ├── utils/               # Utility functions
│   │
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Application entry point
│   └── setupTests.ts        # Test configuration
│
├── .prettierrc
├── eslint.config.js
├── index.html
├── package.json
├── pwa-assets.config.ts     # PWA assets configuration
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── vitest.config.ts
```

## License

MIT License

## Author

Yaroslav Udych

Frontend / Full-Stack Developer

## Contact

Feel free to reach out for collaborations or opportunities.

- Website: [webdevelop.cz](https://webdevelop.cz)
- LinkedIn: [Yaroslav Udych](https://www.linkedin.com/in/udych-yaroslav/)
- Email: [udych.dev@gmail.com](mailto:udych.dev@gmail.com)
