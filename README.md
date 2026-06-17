# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the app:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5174`

## What this app includes

- React + Vite frontend
- React Router page routing
- localStorage-based auth/demo wallet
- deposit, airtime, data, and bill payment flows
- Protected routes and 404 page

## Important notes

This app is currently a demo/prototype.

- Authentication is stored in `localStorage`
- Passwords are saved in plain text
- Payment flows are simulated and not connected to real providers
- Not production-ready until backend/auth/security are added

## Deployment

This app can be deployed as a static site.
For Vercel, Netlify, or Cloudflare Pages:

- Build with `npm run build`
- Deploy the generated `dist` folder

For Vercel, a `vercel.json` file is included with SPA routing.
For Netlify, use `_redirects` in `public`.

## Expanding the app

If you want to make it production-ready next, add:
- real backend authentication
- hashed passwords and secure sessions
- secure API endpoints
- real payment provider integration
- server-side validation and persistence
