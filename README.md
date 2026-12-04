# Abigail Elliott – Portfolio Website

My personal portfolio website, built for **CS6041 (Digital Portfolio)** as part of the MSc in Interaction and Experience Design at the University of Limerick.

**Live site:** https://ellio24a.github.io/PortfolioWebsite/

The site shows who I am as a designer and maker. It covers my UX, coding, woodworking, physical computing, video and photography projects, as well as my journey to UX/UI design.

---

## Tech Stack

- **React 19** with **TypeScript**
- **Vite** – development server and production build
- **React Router** – page navigation without full reloads
- **React Icons** – email, LinkedIn and GitHub icons
- **GitHub Actions** – builds and deploys the site on every push to `main`
- **GitHub Pages** – hosting

---

## Pages

| Page | What it shows |
|---|---|
| **Home** | Two image panels linking to Projects and About Me |
| **Projects** | A grid of project tiles |
| **Project Detail** | One reusable layout for every project: video or image, facts strip, Contents links, sections with process photos, tools and skills, references and downloads |
| **About Me** | Introduction, horizontal journey timeline with Read more toggles, skills, education, experience, technical projects, leadership and a resume download |
| **Contact Me** | Email, LinkedIn and GitHub links |

---

## Project Structure

```
src/
├── main.tsx              # Starts the app and renders App
├── App.tsx               # Sets up React Router and all the page routes
├── App.css               # All site styles, organised into numbered sections
├── index.css             # Base styles, colours and fonts
├── components/
│   ├── Navbar.tsx        # Navigation bar on every page
│   ├── Footer.tsx        # Footer on every page
│   └── RouteFocus.tsx    # Updates the tab title and moves focus on every page change
├── pages/
│   ├── Home.tsx
│   ├── Projects.tsx
│   ├── ProjectDetail.tsx # Builds every project page from projects.ts
│   ├── AboutMe.tsx
│   └── ContactMe.tsx
├── data/
│   └── projects.ts       # All project content and the Project/ProjectSection types
└── assets/               # Images, videos and PDFs, one folder per project
```

---

## Running the Site Locally

You need [Node.js](https://nodejs.org/) installed.

```bash
npm install       # install the dependencies
npm run dev       # start the development server
```

Then open the address Vite prints (usually http://localhost:5173/PortfolioWebsite/).

Other commands:

```bash
npm run build     # type-check and build the finished site into dist/
npm run preview   # preview the built site locally
npm run lint      # check the code with ESLint
```

---

## Adding a New Project

All project pages are built from data, so a new project needs no new page code.

1. Add the project's images, video or PDFs to a new folder in `src/assets/`.
2. Import them at the top of `src/data/projects.ts`.
3. Add a new entry to the `projects` list, following the `Project` type (id, title, summary, image, facts, sections and so on).

The project then appears on the Projects page and gets its own page at `/projects/<id>` automatically.

---

## Deployment

The site deploys automatically with GitHub Actions (`.github/workflows/deploy.yml`). Every push to `main`:

1. **Builds** the site: checks out the code, installs Node.js and the dependencies, and runs `npm run build`. If the build fails, nothing is deployed.
2. **Deploys** the finished `dist/` folder to GitHub Pages.

GitHub Pages setup notes:

- `vite.config.ts` sets `base: '/PortfolioWebsite/'` because the site lives at a subpath, not the root of the domain.
- React Router uses the same base as its `basename`, so links point to the right place.
- The build copies `index.html` to `404.html`, so refreshing a subpage (such as a project page) loads the app instead of a GitHub 404 error.
- Images and files are imported in the code rather than linked with `/` paths, so Vite includes them in the build with the correct address.

---

## Accessibility

Accessibility was a core requirement for this site:

- **RouteFocus** announces each page change by updating the tab title and moving focus to the page's main heading
- a skip link so keyboard users can jump past the navigation
- one main heading per page and labelled links and icons
- descriptions of each video for screen reader users
- the timeline's Read more toggles use native `<details>` elements, so they work with a keyboard and screen readers

The site has been tested with VoiceOver on macOS.

---

## Author

**Abigail Elliott**
- LinkedIn: https://www.linkedin.com/in/abby-elliott-425474254
- GitHub: https://github.com/ellio24a

© 2026 Abigail Elliott. All rights reserved.
