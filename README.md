# Adrax Portfolio

This project is a high-performance, animated portfolio built with React, Vite, and Tailwind CSS.

## Deployment to Vercel

To connect this repository to Vercel and deploy it:

1.  **Push to GitHub:**
    *   Initialize a git repository: `git init`
    *   Add all files: `git add .`
    *   Commit: `git commit -m "Initial commit"`
    *   Create a new repository on GitHub and follow the instructions to push your local code.

2.  **Connect to Vercel:**
    *   Go to [Vercel](https://vercel.com) and click "Add New" -> "Project".
    *   Import your GitHub repository.
    *   Vercel will automatically detect the Vite project.

3.  **Configure Environment Variables:**
    *   In the Vercel project settings, go to the "Environment Variables" section.
    *   Add `GEMINI_API_KEY` with your actual Gemini API key.
    *   Add `APP_URL` with your production URL (e.g., `https://your-portfolio.vercel.app`).

## Development

To run the project locally:

```bash
npm install
npm run dev
```

## Troubleshooting 404 Errors on Vercel

If you are still seeing a 404 error after deploying:

1.  **Framework Preset:** In your Vercel Project Settings, ensure the **Framework Preset** is set to **Vite**.
2.  **Output Directory:** Ensure the **Output Directory** is set to `dist` (this is the default for Vite).
3.  **Build Command:** Ensure the **Build Command** is `npm run build` or `vite build`.
4.  **Root Directory:** If your code is in a subfolder, make sure the **Root Directory** in Vercel settings points to that folder.
5.  **Clean Cache:** Sometimes Vercel caches old builds. Try to "Redeploy" with the "Clear Cache" option checked in the Vercel dashboard.
6.  **Check `vercel.json`:** Ensure the `vercel.json` file is in the root of your repository and contains the rewrite rule to `index.html`.
