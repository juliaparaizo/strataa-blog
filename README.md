# STRATAA Blog

A sophisticated editorial blog built with Next.js and Notion CMS integration. Features a minimalist design inspired by premium law firms, with STRATAA's distinctive red branding.

## Features

- **Editorial Design**: Clean, minimalist layout with premium typography
- **Notion CMS**: Content management through Notion databases
- **Responsive Layout**: Mobile-first design with Tailwind CSS
- **Static Generation**: Pre-rendered pages for optimal performance
- **Dynamic Routing**: SEO-friendly URLs for individual posts
- **Fallback Mode**: Static content when Notion is unavailable

## Design System

- **Colors**: STRATA Red (#D0182A), Off-white (#F8F5F2)
- **Typography**: Playfair Display (headings), Inter (body text)
- **Style**: Editorial minimalism with generous whitespace

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Notion (optional):
   ```bash
   cp .env.local.example .env.local
   # Add your Notion credentials
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) to view the site

## Notion Setup

See [NOTION_SETUP.md](./NOTION_SETUP.md) for detailed instructions on configuring Notion as your CMS.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── insights/[slug]/    # Dynamic blog post routes
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Homepage
├── components/
│   ├── blog/               # Blog-related components
│   └── layout/             # Layout components
├── lib/                    # Utilities and data
│   ├── notion.ts           # Notion API integration
│   └── posts.ts            # Post data management
└── types/                  # TypeScript type definitions
```

## Technologies

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS v4**: Utility-first styling
- **Notion API**: Content management
- **Marked**: Markdown rendering

## Deployment

This project can be deployed to any platform that supports Next.js:

- [Vercel](https://vercel.com) (recommended)
- [Netlify](https://netlify.com)
- [Railway](https://railway.app)

Make sure to configure your Notion environment variables in your deployment platform.
