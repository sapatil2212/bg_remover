# PixelWizard – AI Background Remover (MVP)

Next.js 14 App Router app to upload an image, remove the background with Remove.bg, preview before/after, and download the result. Images are stored as MySQL BLOBs via Prisma. Includes a cleanup endpoint that deletes records older than 1 hour.

## Stack
- Next.js 14, React 18, TypeScript
- Tailwind CSS, Framer Motion
- Prisma + MySQL
- Remove.bg API, sharp

## Setup

1. Install dependencies

```bash
npm install
```

2. Create `.env.local`

```env
DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE"
REMOVE_BG_API_KEY="your-removebg-api-key"
```

3. Prisma

```bash
npx prisma generate
npx prisma db push
```

4. Run dev server

```bash
npm run dev
```

Open http://localhost:3000

## Cleanup (demo only)
- API: `POST /api/cleanup`
- Script: `npm run cleanup`

## Notes
- Images are stored as BLOBs for the MVP. Consider S3/R2 in production.
- The API is structured to swap Remove.bg for another service later.

## References
- Inspiration: https://www.pixelcut.ai/
- Remove.bg API: https://www.remove.bg/api
