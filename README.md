# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project...
## Contact form on Netlify

Deploy with `npm run build` and publish `dist` from the repository root. Netlify discovers `netlify/functions/contact.mjs` and serves it at `/api/contact`. Set these production environment variables in Netlify with Functions access.

- `BREVO_SMTP_USER` is your Brevo SMTP login.
- `BREVO_SMTP_KEY` is a dedicated Brevo SMTP key.
- `BREVO_SENDER_EMAIL` is the sender address verified in Brevo.

Redeploy after changing these settings. Never use a `VITE_` prefix or commit credentials. The function requires STARTTLS on port 587 at `smtp-relay.brevo.com`.

The form delivers to the portfolio owner only. Reply in Gmail to respond to the visitor. Run `node --test tests/contact.test.mjs` for offline tests. Use Netlify Dev to exercise the function locally. Plain Vite serves only the frontend.
