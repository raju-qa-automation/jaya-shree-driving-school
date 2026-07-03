# Jaya Shree Driving School

Production-ready Next.js website for a driving school in Visakhapatnam.

## Local development

```bash
npm install
copy .env.example .env.local
npm run dev
```

## Vercel deployment

1. Push this folder to a Git repository and import it into Vercel.
2. Add all variables from `.env.example` in **Project Settings → Environment Variables**.
3. In Resend, verify the sender domain used by `BOOKING_FROM_EMAIL`.
4. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain and redeploy.

The booking endpoint validates requests, applies basic throttling, and emails each request through Resend. Customer data is not stored by the application.

## Checks

```bash
npm run typecheck
npm run build
```
