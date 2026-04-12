# Frontend README

This file contains the frontend details for the portfolio project.

## Frontend Stack
- React
- Vite
- Bootstrap
- Axios
- React Router

## Main Routes
- `/` public portfolio page
- `/admin` admin login
- `/admin/dashboard` protected admin dashboard

## Public UI Sections
- Home
- About
- Projects
- Certifications
- Contact
- Footer

## Admin Dashboard Features
- Update public profile details
- Manage projects
- Manage certifications
- Manage experience
- Manage education
- Manage skills
- Upload, replace, download, and delete resume and CV documents

## Important Files
```text
src/
|-- App.jsx
|-- components/
|   |-- AdminSidebar.jsx
|   |-- Footer.jsx
|   |-- Navbar.jsx
|   |-- ProjectCard.jsx
|   |-- CertificateCard.jsx
|   `-- ProtectedRoute.jsx
|-- pages/
|   |-- Admin.jsx
|   |-- AdminLogin.jsx
|   |-- Home.jsx
|   |-- About.jsx
|   |-- Projects.jsx
|   |-- Certifications.jsx
|   |-- Contact.jsx
|   `-- PortfolioPage.jsx
|-- services/
|   |-- api.js
|   |-- authService.js
|   `-- adminAuthStorage.js
|-- styles/
`-- utils/
```

## Scripts
```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Frontend `.env` Options
Direct backend mode:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Proxy mode:
```env
API_SERVER=http://localhost:5000
```

Optional HTTPS for local Vite dev:
```env
VITE_DEV_HTTPS=true
```

## Current Auth Behavior
- Admin login depends on backend `.env` credentials
- The frontend stores session info and a mirrored admin token in `sessionStorage`
- Protected requests include a bearer token automatically
- The dashboard refreshes session status while active
- There is no frontend password-change form

## Build Output
- Production build output: `frontend/client-script/dist/`

## Run Frontend Only
```bash
cd frontend/client-script
npm install
npm run dev
```

From the root workspace:
```bash
npm run dev:frontend
```

## Troubleshooting
- If admin redirects to login, restart backend and log in again
- If API requests fail, check `VITE_API_BASE_URL` or `API_SERVER`
- If uploads fail, check backend Cloudinary configuration
- If public data looks old or missing, check backend database mode vs fallback mode
