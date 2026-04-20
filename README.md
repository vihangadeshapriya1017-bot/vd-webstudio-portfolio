# VD WEBSTUDIO

High-end Next.js portfolio site with SEO, schema markup, and production-ready contact flow.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Create `.env.local` from `.env.example`:

```bash
cp .env.example .env.local
```

Required for production contact delivery:

- `RESEND_API_KEY`
- `CONTACT_FROM_EMAIL`
- `CONTACT_TO_EMAIL`

Recommended:

- `NEXT_PUBLIC_SITE_URL` (your live domain)
- `NEXT_PUBLIC_GA_ID` (if analytics is enabled)

## Production Checks

```bash
npm run lint
npm run build
```

## Deploy on Vercel

1. Push this repo to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel.
3. Add environment variables from `.env.example` in Vercel Project Settings -> Environment Variables.
4. Deploy.

### Custom Domain + SSL

1. In Vercel: Project -> Settings -> Domains -> add your domain.
2. Add the DNS records Vercel provides at your domain registrar.
3. Wait for verification; Vercel automatically provisions SSL (HTTPS).
4. Set `NEXT_PUBLIC_SITE_URL` to the final primary domain and redeploy.
