# Muhammad Abrar Portfolio - Project Reference

## Purpose

This repository contains Muhammad Abrar's personal portfolio website. It is a single-page React application built with Vite. The site presents the owner's biography, education, work experience, achievements, certificates, technical skills, projects, and contact information.

This file is intended to give coding agents and contributors enough context to modify the repository safely without repeatedly rediscovering the project structure.

## Technology Stack

- React 18
- Vite 6
- JavaScript and JSX
- React Router DOM 7
- Material UI 6 (`@mui/material`, `@mui/icons-material`)
- React Icons
- React Toastify
- ESLint

The application is frontend-only. There is no backend, database, API server, authentication system, or environment-variable-based configuration in the repository.

## Run and Verification Commands

```powershell
npm install
npm run dev
npm run build
npm run lint
npm run preview
```

Use `npm run build` as the primary compilation check after changes. Use `npm run lint` to check JavaScript and React lint issues.

## Application Entry Points and Routing

- `index.html` - Vite HTML entry document.
- `src/main.jsx` - React DOM bootstrapping and global CSS import.
- `src/App.jsx` - Browser routing configuration.
- `src/App.css` - Application-level CSS.
- `src/index.css` - Global body and base CSS.

Routes are:

| URL | Component | Purpose |
|---|---|---|
| `/` | `Home.jsx` | Hero section, typing roles, social links, CV download |
| `/introduction` | `Introduction.jsx` | Biography, education, experience, achievements, certificates |
| `/skills` | `Skills.jsx` | Technical skill category cards |
| `/myprojects` | `MyProject.jsx` | Portfolio project listing |
| `/contact` | `Contactus.jsx` | Contact details and mailto form |

`BrowserRouter` is used. If the site is deployed to a static host, configure SPA fallback routing so unknown routes load `index.html`.

## Component Responsibilities

### `src/Components/NavBar.jsx`

Desktop and mobile navigation. Uses Material UI `AppBar`, `Toolbar`, `Menu`, and React Router `Link` components.

### `src/Components/Home.jsx`

Primary landing page. Contains:

- Animated typing roles.
- Name and profile introduction.
- LinkedIn, email, phone, and GitHub actions.
- CV download.
- Profile portrait.

The downloadable PDF is currently served from `src/Components/Abrar_CV.pdf`. The newer LinkedIn-generated PDF remains available as a separate public asset for later use.

### `src/Components/Introduction.jsx`

Main resume-like page. Data is stored locally inside `resumeData` and divided into:

- `biography`
- `education`
- `experience`
- `achievements`
- `certificates`

Experience items are rendered through `TimeLine.jsx`. Other tabs are rendered as Material UI cards.

### `src/Components/TimeLine.jsx`

Reusable vertical timeline for experience entries. It expects objects with `title`, `university`, `year`, and `description` fields.

### `src/Components/Skills.jsx`

Static skill-card layout. Skills are represented by icon components from React Icons and are grouped into frontend, backend, databases, programming languages, tools, UI/UX, and Microsoft tools.

### `src/Components/MyProject.jsx`

Local array of project objects. Each project may include:

- `name`
- `category`
- `languages`
- `description`
- `codeLink`
- `activeLink`
- `videoLink`

### `src/Components/Project.jsx`

Reusable project card. It conditionally renders code, active, and video buttons based on supplied links.

### `src/Components/Contactus.jsx`

Displays contact details and a controlled contact form. Submitting the form opens the user's default email client using `mailto:`. It does not send data through a backend or third-party service.

## Public and Asset Files

- `src/Components/Abrar.png` - Homepage portrait.
- `src/Components/Abrar_CV.pdf` - Existing older CV asset currently used for homepage downloads.
- `public/Muhammad_Abrar_Profile.pdf` - Newer LinkedIn-generated profile PDF retained for a future CV update.
- `public/` - Files that need to be reachable directly from the deployed website.

When adding downloadable files, prefer placing them in `public/` and reference them by a root-relative path such as `/filename.pdf`.

## Current Profile Information

Use these values unless the user supplies a newer update:

- Name: Muhammad Abrar
- Location: Lahore, Punjab, Pakistan
- Phone: `+92 3006241919`
- Email: `muhamadabraramjad@gmail.com`
- LinkedIn: `https://www.linkedin.com/in/muhammad-abrar-07315a290/`
- GitHub: `https://github.com/Abrar140`
- LeetCode: `https://leetcode.com/u/abrar140/`
- Portfolio: `https://abrarportfolio-two.vercel.app/`

Education:

- BS Software Engineering, COMSATS University Lahore Campus, 2021-2025, CGPA 3.67.
- FSC Pre-Engineering, Superior Group of Colleges, 2019-2021, 98%.
- Matriculation Computer Science, Sapphire School of Learning, 2007-2019, 94%.

Recent experience:

- Junior Software Developer, Contour Software, May 2026-present.
- Junior Software Engineer, Harris Computer/NorthStar Utilities Solutions, February 2026-present.
- Software Engineering Trainee, Contour Software, September 2025-April 2026.
- Software Engineer Intern, OptimaGeeks, July 2025-August 2025.
- Software Developer/Web Development work at Punjab Workers Welfare Fund, 2024-2025.

Core areas represented by the current portfolio:

- Java
- Angular
- JavaScript
- .NET
- SQL Server
- REST APIs
- Karate
- Cypress
- Git
- React
- MERN and MEAN development
- Node.js and NestJS
- PostgreSQL, MySQL, MongoDB, and Supabase

## Profile Update Locations

The latest personal details are distributed across several files. When a profile fact changes, search before editing and update all relevant locations consistently.

- Name, roles, summary, CV link, social links: `src/Components/Home.jsx`
- Biography, education, experience, achievements, certificates: `src/Components/Introduction.jsx`
- Location, phone, email, LinkedIn, GitHub, LeetCode: `src/Components/Contactus.jsx`
- Navbar name: `src/Components/NavBar.jsx`
- Project list: `src/Components/MyProject.jsx`
- Skill icons and categories: `src/Components/Skills.jsx`
- Downloadable PDF: `src/Components/Abrar_CV.pdf`

Use consistent URLs with trailing slashes where appropriate. Also search for a link or value before assuming only one copy exists.

## SEO and Search-Engine Maintenance

- `src/Components/SEO.jsx` is the route-level metadata source. Its `routeMetadata` object controls page title, description, keywords, and Schema.org page type for each route.
- When adding or removing a React route, update all of the following together:
  - Add/remove the route in `src/App.jsx`.
  - Add/remove its metadata entry in `routeMetadata` in `src/Components/SEO.jsx`.
  - Add/remove its URL in `public/sitemap.xml`.
  - Keep `robots.txt` pointing to the live sitemap.
  - Update canonical and social URLs if the live domain changes.
- When changing a name, role, location, education, experience, social profile, or primary skill list, update the matching values in `SEO.jsx`, `index.html`, visible components, and `PROJECT_REFERENCE.md`.
- When changing a project name, description, technologies, live URL, or repository URL, update `src/Components/MyProject.jsx` and review the project metadata and descriptions in `src/Components/SEO.jsx`.
- Keep `public/robots.txt`, `public/sitemap.xml`, `index.html`, and `vercel.json` in production so direct route requests and crawlers can access the SPA correctly.
- Update sitemap `<lastmod>` dates only when relevant page content changes; use ISO date format `YYYY-MM-DD`.
- Use unique page titles and descriptions for indexed routes. Unknown routes should be redirected or marked `noindex`; do not add them to the sitemap.

## Visual and Styling Conventions

- Dark background: commonly `#121212`.
- Card background: commonly `#1e1e1e`.
- Accent color: `#f39c12`.
- Accent hover/darker color: `#d68709`.
- Text is mostly white or light gray.
- Most layout and responsive behavior is implemented with Material UI `sx` props and `Grid` breakpoints.
- Icons use `@mui/icons-icons` and `react-icons`.
- React Toastify is used for small success/error notifications.

Preserve this visual style unless the user explicitly requests a redesign.

## Shared Theme and Colors

- `src/theme.js` is the shared source for portfolio palette colors and reusable shadows.
- The site uses a modern navy/dark-blue visual system with a cyan accent.
- The navbar uses a sticky, translucent glass-style header.
- Main pages use centered maximum-width containers, radial background accents, consistent 12-20px radii, restrained borders, and responsive spacing.
- Import `colors` for backgrounds, text, borders, accent states, and timeline colors.
- Import `shadows` for card, hover, and image shadow values.
- `src/main.jsx` wraps the application with the shared MUI `ThemeProvider`.
- Add a new repeated color or shadow to `src/theme.js` instead of defining a new literal in JSX.

## Light and Dark Mode

- `src/theme.js` provides both dark and light palette definitions.
- `ThemeModeProvider` creates the active MUI theme and persists the selected mode in `localStorage`.
- The selected mode is stored under `portfolio-theme` and restored on the next visit.
- The navigation bar provides sun/moon toggle controls on desktop and mobile.
- Components should continue using `colors` from `src/theme.js` so both modes remain consistent.

## Data Management

There is no centralized profile or content data file. Content is currently hardcoded in JSX components. The main duplication points are:

- Resume data in `Introduction.jsx`.
- Projects in `MyProject.jsx`.
- Skills in `Skills.jsx`.
- Contact and social details in `Home.jsx` and `Contactus.jsx`.

A future refactor could move profile data to `src/data/profile.js`, but it should not be undertaken unless explicitly requested.

## Known Content and Maintenance Notes

- `Introduction.jsx` contains duplicate Better Business Communication entries and duplicate AI-related certificate entries. Do not assume duplicates are intentional; verify with the user or source certificate before removing or merging them.
- Experience entries in `Introduction.jsx` include overlapping/related periods that should be reviewed when timeline ordering is updated.
- `Abrar_CV.pdf` is older than `public/Muhammad_Abrar_Profile.pdf` and may contain outdated information.
- Some project descriptions contain spelling or grammar issues, such as `Bloging`, `recive`, and `organiztaion`. Improve them only as part of an explicit content cleanup request.
- External links point to Google Drive, YouTube, GitHub, LinkedIn, Vercel, and other services. Verify a link before changing it if the source file is not supplied.
- The contact form is not a backend form: it creates a `mailto:` link rather than storing or sending messages.
- Avoid committing generated build output or secrets. There are currently no environment secrets in the project.

## Git and Change Safety

- Do not commit or push changes unless the user explicitly asks.
- Review `git diff` before finalizing edits.
- Prefer focused changes to existing files rather than large redesigns.
- Do not overwrite user work or remove existing content without confirmation.
- Run `npm run build` after code changes and report any remaining errors.

## Testing Checklist

Before finishing a change:

1. Run `npm run build`.
2. Run `npm run lint` when JavaScript or JSX files were edited.
3. Start `npm run dev` and verify desktop navigation.
4. Verify mobile navigation and card layouts.
5. Test all route URLs.
6. Test external social and project links.
7. Test the CV download on `/`.
8. Test the contact form's `mailto:` behavior.
9. Confirm no accidental commit was created.

## Recommended File Placement for Future Work

- Reusable UI components: `src/Components/`
- Static downloadable files: `public/`
- Source-imported images: `src/Components/` or a dedicated `src/assets/`
- Shared profile/project data, if introduced later: `src/data/`
- Shared reusable styles, if introduced later: `src/styles/`

## Agent Instructions

- Read this file before making substantial changes.
- Use existing Material UI and React patterns unless the task explicitly requires a framework or architecture change.
- Keep JSX valid and preserve responsive behavior.
- Search for repeated profile values before updating personal information.
- Distinguish verified current facts from potentially outdated or duplicate content.
- Keep changes focused and do not commit unless explicitly instructed.
