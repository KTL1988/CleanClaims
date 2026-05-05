# CleanClaims Sales Academy — Vercel Ready

This package is set up for a simple Vercel deployment.

## Easiest deployment path

1. Create a GitHub repository.
2. Upload everything inside this folder to the repository.
3. Go to Vercel → Add New Project → Import your GitHub repo.
4. Vercel should auto-detect Vite.
5. Use these settings if asked:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
6. Click Deploy.

## AI roleplay setup

The app will still load without an API key. The AI roleplay screen will show a friendly setup message until you add the key.

In Vercel:

Project → Settings → Environment Variables

Add:

`ANTHROPIC_API_KEY=your_key_here`

Then redeploy.

## Local testing

```bash
npm install
npm run dev
```

Open the local URL Vite gives you, usually:

`http://localhost:5173`
