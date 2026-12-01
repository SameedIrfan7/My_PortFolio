# Sameed Irfan — Portfolio

A responsive, single-page portfolio for a full-stack software engineer. It combines an editorial-style interface with an optional Three.js scene, motion effects, selected projects, and a contact form.

**Live site:** [portfolio.d4vnci.tech](https://portfolio.d4vnci.tech)

## Features

- Responsive portfolio sections for the introduction, about, projects, and contact.
- 3D scenes and animated details, with a lightweight mode for reduced visual effects.
- Contact form with Cloudflare Turnstile verification and EmailJS delivery when configured.
- Email-app fallback when the public Turnstile site key is not configured.
- Vercel deployment with client-side route rewrites.

## Tech stack

- React 18 and Vite
- Three.js with React Three Fiber and Drei
- Tailwind CSS
- Vercel Functions for the contact endpoint

## Run locally

Requires Node.js and npm.

```sh
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Contact form setup

For local development with the Vercel contact API:

1. Copy `.env.example` to `.env`.
2. Set the required EmailJS and Cloudflare Turnstile values.
3. Add the local and deployed hostnames to `CONTACT_ALLOWED_ORIGINS`.
4. Run `vercel dev` to serve both the site and `/api/contact`.

Configure these variables in Vercel for production as well:

| Variable | Purpose |
| --- | --- |
| `VITE_TURNSTILE_SITE_KEY` | Public Turnstile site key used by the browser |
| `EMAILJS_SERVICE_ID` | EmailJS service |
| `EMAILJS_TEMPLATE_ID` | EmailJS template |
| `EMAILJS_PUBLIC_KEY` | EmailJS public key |
| `EMAILJS_PRIVATE_KEY` | Server-side EmailJS access token |
| `TURNSTILE_SECRET_KEY` | Server-side Turnstile secret |
| `CONTACT_ALLOWED_ORIGINS` | Comma-separated allowed hostnames |

Keep private keys and secrets in environment configuration; do not commit them. Without a Turnstile site key, the contact form prepares a message in the visitor's email app instead of sending it through the API.

## Deployment

The project is deployed on Vercel. Pushes to the connected `main` branch trigger production deployments.
