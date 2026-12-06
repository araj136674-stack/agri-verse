# AGRI-VERSE

AI-powered farming assistant built with React and Vite.

## Run locally

```sh
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and add API keys to enable the Gemini,
weather, and mandi-price integrations. Vite exposes `VITE_` variables in the
browser bundle, so use only API keys that are safe to expose client-side.

## Deploy to GitHub Pages

The GitHub Actions workflow builds and deploys this app when changes are pushed
to `main`. In the repository's **Settings → Pages**, set the build and
deployment source to **GitHub Actions**.

The deployed site uses the `/agri-verse/` project path. API integrations are
not configured by the workflow; the app can be deployed without secrets, but
the integrations need client-safe API keys to work.
