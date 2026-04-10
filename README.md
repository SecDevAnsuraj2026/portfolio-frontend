# 🎨 Portfolio Frontend - Ansuraj

A modern React + Vite portfolio frontend with admin panel, real-time content management, and optimized performance.

**Version:** 1.0.0 | **Author:** Ansuraj | **Status:** Production Ready ✅

---

## 📚 Quick Reference

**Setup:**
```bash
npm install
```

**Development:**
```bash
npm run dev          # Run with HMR (http://localhost:5173)
```

**Production:**
```bash
npm run build        # Optimized dist/ folder
npm run preview      # Preview locally
```

---

## 🗂️ Project Structure

```
src/
├── pages/           # Routes: Home, About, Projects, Admin, Login
├── components/      # Navbar, Footer, Cards, ProtectedRoute
├── services/        # API: authService, portfolioService  
├── utils/           # media.js (responsive breakpoints)
├── styles/          # main.css (global styling)
├── data/            # Static portfolio data
└── assets/          # Images & icons
```

---

## ⚙️ Configuration

**Environment (.env.local):**
```
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 🚀 Deployment

**Build:**
```bash
npm run build
```

**Deploy to:**
1. **Vercel** - Connect GitHub, auto-deploy
2. **Netlify** - Upload dist/ folder  
3. **Any CDN** - Upload dist/ files with HTTPS

---

## 🛠️ Technologies

- React 18+ (UI Framework)
- Vite (10-100x faster builds)
- Axios (HTTP client)
- CSS3 (Responsive design)

---

## 🔐 Authentication

Admin login uses JWT tokens + secure cookies. Protected routes verify token validity.

---

## 🐛 Help

| Problem | Solution |
|---------|----------|
| Backend not running | Start: `npm run dev` in backend folder |
| CORS errors | Check VITE_API_BASE_URL in .env.local |
| Module errors | Run: `npm install` |
| Login issues | Clear cookies in DevTools |

---

**Contact:** ansuraj.secdev@gmail.com | **Bhopal, India** 🇮🇳


Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
