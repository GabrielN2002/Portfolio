# Gabriel Nieves — Portfolio

A personal portfolio website for Gabriel Nieves, a Computer Science student and web developer from Puerto Rico. The site introduces Gabriel, highlights his skills and education, showcases selected software and embedded-systems projects, and provides links to his résumé, GitHub profile, and contact information.

## Features

- Responsive home, about, projects, and contact pages
- Featured project cards with technology tags and GitHub links
- Dynamically generated project preview images
- Light and dark themes based on the visitor's system preference
- Downloadable résumé and direct contact links
- Reusable UI components built with Radix UI and shadcn

## Tech Stack

- [Next.js 16](https://nextjs.org/) with the App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Motion](https://motion.dev/) for interface animations
- [Radix UI](https://www.radix-ui.com/) and [shadcn](https://ui.shadcn.com/) components
- Puppeteer and Chromium for dynamic project images

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
git clone https://github.com/GabrielN2002/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
npm run dev    # Start the development server
npm run build  # Create a production build
npm run start  # Run the production build
npm run lint   # Check the code with ESLint
```

## Project Structure

```text
app/                  Routes, page layouts, styling, and API endpoints
components/           Shared site and UI components
data/projects.ts      Portfolio project content
data/imageGenerators/ Dynamic project preview image templates
lib/                  Shared utilities
public/               Static assets, including the résumé
```

## Updating Portfolio Content

- Edit `data/projects.ts` to add or update projects.
- Edit the pages in `app/` to update biography, skills, education, or contact details.
- Replace `public/resume.pdf` to publish a new résumé.

## Deployment

The site is designed to be deployed on [Vercel](https://vercel.com/). Connect the repository to a Vercel project and deploy with the default Next.js settings.
