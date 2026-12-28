# Elias Marga Portfolio

A responsive React portfolio for Elias Marga. It preserves the profile photo, CV, original About text, verified contact links, and project information supplied with the source portfolio.

## Technologies

- React
- Vite
- JavaScript and JSX
- CSS

## Project structure

```text
public/
  documents/Elias-Marga-CV.pdf
  images/profile1.jpg
src/
  components/
  data/
  sections/
  styles/
  App.jsx
  main.jsx
index.html
vite.config.js
```

Reusable interface pieces live in `src/components`. Page sections live in `src/sections`. Portfolio content is kept in `src/data`. Shared design tokens and styling are in `src/styles`.

## Install and run locally

Open PowerShell in the project directory, `C:\Users\user pc\Desktop\react-portfolio`, then run:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`.

## Production build

```powershell
npm run build
npm run preview
```

Vite writes the production site to `dist/`. The preview command serves that local build for review.

## Update portfolio information

- Edit the name, role, About text, email, social links, and asset paths in `src/data/personalInfo.js`.
- Edit skill groups in `src/data/skills.js`.
- Add or update projects in `src/data/projects.js`. Keep each project in exactly one status array: `completedProjects`, `buildingProjects`, or `plannedProjects`.
- The shared project card reads each project's name, description, technologies, repository, and status from that data.

## Replace the profile photo or CV

- Replace `public/images/profile1.jpg` with the new photo and keep the same filename, or update `profileImage` in `src/data/personalInfo.js` to the new public path.
- Replace `public/documents/Elias-Marga-CV.pdf` with the new CV and keep the same filename, or update `cvDocument` in `src/data/personalInfo.js`.

## Manually configure GitHub Pages later

Deployment is not configured in this project. Before publishing, confirm the repository name and the final Pages URL. The ZIP's original `info.txt` names a `/portfolio/` site path, while the current local Git remote is named `react-portfolio`; use the actual repository path you choose.

The original portfolio listed `https://eliasmarga50-png.github.io/portfolio/` as its site and `https://github.com/eliasmarga50-png/portfolio` as its project repository.

For a project site hosted at `https://USERNAME.github.io/REPOSITORY/`, set Vite's `base` in `vite.config.js` to `'/REPOSITORY/'`. For a user or organization site hosted at the domain root, use `'/'`. Rebuild after changing the base:

```powershell
npm run build
```

To publish manually, put the contents of `dist/` at the root of the branch or folder you choose for GitHub Pages. In the repository's GitHub Pages settings, select **Deploy from a branch**, then choose that branch and its publishing folder and save. Keep the Vite base path aligned with the repository URL. Review the published site, including image and CV links, after GitHub Pages finishes serving the files.
