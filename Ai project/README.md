# Micglad — KNUST Computer Engineering Portfolio

Minimalist Swiss-grid portfolio for Micglad, a Computer Engineering student at KNUST building production apps and working with local AI models, linking directly to [github.com/sssmigolo](https://github.com/sssmigolo).

## Features Included

- **Multi-Page Navigation**: Four pages (**Home**, **Projects**, **Education**, **Contact**) connected by a shared navigation bar and footer.
- **Responsive Mobile View & Menu Toggle**: Collapsible mobile navigation menu with accessible `aria-expanded` controls.
- **Project Category Filter**: Filter repositories on the Projects page across **All Projects**, **Local AI**, and **Web & Mobile**.
- **Validated Contact Form**: Labelled inputs with client-side validation and accessible error feedback.
- **Saved Light / Dark Theme**: Theme toggle in the footer saved to `localStorage`.

## Run Locally on Your PC

No API keys, environment variables, or backend servers are required.

1. Install dependencies:

```bash
npm install
```

2. Start the local development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Deploy Online (Vercel, Netlify, or Render)

1. Push this project to a GitHub repository.
2. Connect the repository on **Vercel**, **Netlify**, or **Render** (Static Site).
3. Use these build settings:
   - **Build Command**: `npm run build`
   - **Publish / Output Directory**: `dist`
4. Deploy and share your live URL.
