# Developer Portfolio

A modern, responsive, and bilingual personal portfolio website built to showcase my professional experience, technical expertise, and selected software development projects.

The portfolio focuses on backend and full-stack development, particularly business-oriented applications built with **ASP.NET Core, Blazor, and SQL Server**.

## Overview

This website serves as my professional portfolio, presenting my development experience through real-world projects, technical skills, and a brief introduction.

It supports both **English and Persian (RTL)**, with a responsive layout and a clean interface designed for desktop and mobile devices.

## Features

- **Bilingual Interface:** English and Persian language support.
- **RTL Support:** Proper right-to-left layout for Persian content.
- **Responsive Design:** Adapted for desktop, tablet, and mobile screens.
- **Project Showcase:** Detailed project descriptions, screenshots, features, and technology stacks.
- **Project Details Dialogs:** Interactive project information with problem, solution, role, and technologies.
- **Professional Experience:** Work history and educational background.
- **Resume Downloads:** Separate English and Persian PDF versions.
- **Contact Section:** Direct email contact and project inquiry workflow.
- **Theme Support:** Interface theme management.
- **GitHub Pages Deployment:** Automated build and deployment using GitHub Actions.

## Tech Stack

| Technology | Purpose |
|---|---|
| JavaScript (ES Modules) | Application logic and interactive components |
| Vite | Development server and production build |
| SCSS / Sass | Styling and stylesheet organization |
| Bootstrap 5 | Responsive layout and UI utilities |
| postcss-rtlcss | RTL stylesheet support |
| Bricolage Grotesque | English typography |
| Vazirmatn | Persian typography |
| GitHub Actions | Automated deployment |

## Project Structure

```text
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   ├── cv/
│   │   ├── sina-en.pdf
│   │   └── sina-fa.pdf
│   ├── favicon.svg
│   └── images/
│       └── projects/
├── src/
│   ├── components/
│   │   ├── app-shell/
│   │   ├── contact/
│   │   ├── dialog/
│   │   ├── experience/
│   │   ├── expertise/
│   │   ├── hero/
│   │   ├── navbar/
│   │   ├── project-card/
│   │   ├── project-dialog/
│   │   └── work/
│   ├── core/
│   │   ├── component.js
│   │   ├── dialog-service.js
│   │   ├── fx.js
│   │   ├── i18n.js
│   │   ├── mail.js
│   │   └── theme.js
│   ├── data/
│   │   └── projects.js
│   ├── locales/
│   │   ├── en.js
│   │   └── fa.js
│   ├── styles/
│   │   └── main.scss
│   └── main.js
├── index.html
├── package.json
├── vite.config.js
└── .gitignore
```

## Featured Projects

The portfolio showcases software projects across several business domains:

- **Dastlaf Plus:** Accounting platform with accounting-document validation and tax-system CSR workflows.
- **Kavan Jewellery:** E-commerce platform with dynamic pricing, REST API, and administration panel.
- **GTA Trading Panel:** Gold trading management system with invoicing, automatic making-charge calculations, and inventory management.
- **OX Cylinder Inspection:** Laboratory inspection system with dynamic questions and standards-based quality control.
- **Shomagraash B2B Portal:** Jewellery B2B catalog and ordering platform with OTP authentication.
- **Toos E-Voting:** University electronic voting system with department-scoped elections.
- **Zaerin Caravan Management:** Pilgrim caravan registration, accommodation tracking, and meal reporting.
- **Azonik Device and File Panel:** Device and technical-file management with role-based access and download tracking.

## Getting Started

### Prerequisites

- Node.js 22 or later
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

Navigate to the project directory:

```bash
cd YOUR_REPOSITORY
```

Install dependencies:

```bash
npm install
```

### Development

Start the local development server:

```bash
npm run dev
```

Vite will provide a local URL where you can view the portfolio.

### Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The generated production files are placed in the `dist/` directory.

## Deployment

This project includes a GitHub Actions workflow for automatic deployment to **GitHub Pages**.

The workflow:

1. Runs when changes are pushed to the `main` branch or manually triggered.
2. Installs dependencies using `npm ci`.
3. Builds the project using Vite.
4. Publishes the generated `dist/` directory to GitHub Pages.

Make sure GitHub Pages is configured to use **GitHub Actions** as its deployment source.

## Customization

### Personal Information

Update the relevant content in:

- `src/locales/en.js` — English content.
- `src/locales/fa.js` — Persian content.

### Projects

Project information is managed in:

```text
src/data/projects.js
```

You can update project titles, descriptions, features, responsibilities, and technology stacks there.

### Project Images

Place project screenshots in:

```text
public/images/projects/<project-id>/
```

Update the image count in `src/data/projects.js` to match the number of screenshots available for each project.

### Resume Files

Replace the resume PDFs in:

```text
public/cv/
```

Keep the filenames `sina-en.pdf` and `sina-fa.pdf`, or update the corresponding references in the application.

## Author

**Seyed Sina Hossein Vaez**

Full-Stack .NET Developer specializing in ASP.NET Core, C#, Blazor, REST APIs, and SQL Server.

- GitHub: [github.com/sinahosseini](https://github.com/sinahosseini)
- LinkedIn: [linkedin.com/in/sina-hosseini-vaez](https://linkedin.com/in/sina-hosseini-vaez)

---

Built with care to present my work, experience, and passion for software development.