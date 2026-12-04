# Abigail Elliott – Portfolio Website

This is my portfolio website for CS6041 (Digital Portfolio), part of the MSc in Interaction and Experience Design at the University of Limerick. You can view the live site at https://ellio24a.github.io/PortfolioWebsite/.

The website is built with React, TypeScript, Vite and React Router. It has five pages: a Home page that links to my projects and About Me page, a Projects page showing all of my work, a Project Detail page that uses one layout for every project, an About Me page with my introduction, journey timeline, skills and resume, and a Contact Me page with my email, LinkedIn and GitHub.

The code is split into folders to keep it organised. The `src/components` folder holds the parts used on every page (the Navbar, Footer and RouteFocus), `src/pages` holds one file for each page, `src/data/projects.ts` holds all of the project content, and `src/assets` holds the images, videos and PDFs. To run the site locally, install Node.js, then run `npm install` followed by `npm run dev` in the project folder.

The site is hosted on GitHub Pages. Every time I push to the `main` branch, a GitHub Actions workflow (`.github/workflows/deploy.yml`) builds the site and publishes it automatically.

Created by Abigail Elliott – [LinkedIn](https://www.linkedin.com/in/abby-elliott-425474254) · [GitHub](https://github.com/ellio24a)
