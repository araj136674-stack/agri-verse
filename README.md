# AGRI-VERSE

AI-powered farming assistant built with React and Vite.

## Run locally

```sh
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and add the server-side API keys:

- `GEMINI_API_KEY`
- `OPENWEATHER_API_KEY`
- `DATA_GOV_IN_API_KEY`

Do not add a `VITE_` prefix to these keys. They are read only by the serverless
handlers in `api/` and must not be bundled into the browser.

Run locally with `npx vercel dev` so the `/api/*` handlers are available.
Running only `npm run dev` serves the UI but does not execute the serverless
API handlers.

## Deploy to GitHub Pages

The GitHub Actions workflow builds and deploys this app when changes are pushed
to `main`. In the repository's **Settings → Pages**, set the build and
deployment source to **GitHub Actions**.

The deployed site uses the `/AGRI-VERSE-landing-page/` project path.

GitHub Pages can only host static files and cannot execute this project's
serverless `api/` handlers. Deploy on Vercel (or another serverless host), set
the environment variables there, and enable the `/api/*` routes.
