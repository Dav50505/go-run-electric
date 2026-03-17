# Go-Run Electric Website

Marketing site for Go-Run Electric, a licensed electrician serving Auburn, CA and surrounding Placer County communities. Built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- React Hook Form

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open `http://localhost:3000`.

## Environment Variables

Copy the example file and set values as needed:

```bash
cp .env.example .env.local
```

Required variable:

- `WEB3FORMS_ACCESS_KEY`

Notes:

- In development, if `WEB3FORMS_ACCESS_KEY` is missing, the contact form uses a server-side fallback that logs the validated submission payload and still returns success.
- In production, the form requires a valid `WEB3FORMS_ACCESS_KEY`.

## Build and Production Check

Run the production build locally:

```bash
npm run build
```

The site is structured for Vercel deployment.

## Content and Launch Notes

- Real Google Business Profile and Google review URLs still need to be added once provided by the client.
- `public/og-image.jpg` is the current Open Graph image.
- The contact form posts to Web3Forms when `WEB3FORMS_ACCESS_KEY` is configured.

## Project Structure

- `app/` routes, metadata, API handlers, and global layout
- `components/` reusable layout, section, and UI components
- `lib/` site config, schemas, and helpers
- `public/` static assets and social preview image
