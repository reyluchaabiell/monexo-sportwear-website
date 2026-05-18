# Deployment Guide - Monexo

## Local Check

```bash
npm install
npm run typecheck
npm run build
npm run audit
```

## Vercel Deploy

1. Push repository ke GitHub.
2. Import repository di Vercel.
3. Pastikan preset Next.js terdeteksi.
4. Gunakan build command `npm run build`.
5. Deploy.

## After Deploy

Update `lib/site.ts`:

```ts
export const siteConfig = {
  url: "https://domain-kamu.vercel.app"
};
```

Cek:

- `/sitemap.xml`
- `/robots.txt`
- `/products`
- `/checkout`
- `/admin`

## Notes

Project ini tidak membutuhkan environment variable karena semua data masih dummy/local.
