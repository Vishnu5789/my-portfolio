# Professional Portfolio Website

A modern, frontend-only portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **shadcn/ui**. Features an AI chatbot powered by Anthropic Claude, MDX blog, and fully config-driven content.

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Add your Anthropic API key to .env.local
# ANTHROPIC_API_KEY=sk-ant-...

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS** + glassmorphism design
- **Framer Motion** animations
- **shadcn/ui** components
- **Anthropic Claude API** (claude-sonnet-4-6) for chatbot
- **MDX** blog posts via `next-mdx-remote`

## Project Structure

```
├── config/              # All portfolio data (edit these!)
│   ├── profile.ts       # Name, bio, photo, social links, contact
│   ├── skills.ts        # Skills with categories and proficiency
│   ├── experience.ts    # Work history timeline
│   ├── projects.ts      # Portfolio projects
│   ├── testimonials.ts  # Client/colleague testimonials
│   └── chatbot.ts       # AI system prompt and knowledge base
├── content/blog/        # MDX blog post files
├── components/
│   ├── sections/      # Page sections (Hero, About, etc.)
│   ├── chat/          # AI chatbot widget
│   └── ui/            # Reusable UI components
└── app/
    ├── page.tsx       # Single-page portfolio
    ├── blog/          # Blog listing + post pages
    └── api/chat/      # Claude API route
```

## Updating Your Content

### Profile & Contact (`config/profile.ts`)

Update your personal information:

```typescript
export const profile = {
  name: "Your Name",
  firstName: "Your",
  role: "Your Role",
  roles: ["Role 1", "Role 2"],  // Typing animation in hero
  tagline: "Your tagline",
  bio: "Your full bio...",
  photo: "/your-photo.jpg",      // Or external URL
  stats: [...],                  // About section counters
  socialLinks: [...],            // Social presence cards
  contact: {
    email: "you@email.com",
    location: "Your City",
    availability: "available", // "available" | "limited" | "unavailable"
    resumeUrl: "/resume.pdf",
  },
};
```

### Skills (`config/skills.ts`)

Add or modify skills with category and proficiency (0-100):

```typescript
{ name: "React", category: "Frontend", proficiency: 95 }
```

Categories: `Frontend`, `Backend`, `Tools`, `Cloud`, `Design`, `Mobile`

### Experience (`config/experience.ts`)

Add work history entries with responsibilities and technologies.

### Projects (`config/projects.ts`)

Add portfolio projects with thumbnails, tech stack, and links.

### Testimonials (`config/testimonials.ts`)

Add client/colleague quotes with photos and ratings.

### Chatbot (`config/chatbot.ts`)

The system prompt automatically pulls data from other config files. Customize:

- `welcomeMessage` — First message shown in chat
- `systemPrompt` — Additional instructions (auto-generated from your data)
- `model` — Claude model ID (default: `claude-sonnet-4-6`)

## Adding Blog Posts

Create a new `.mdx` file in `content/blog/`:

```mdx
---
title: "Your Post Title"
date: "2025-06-01"
excerpt: "A brief summary of the post."
coverImage: "https://images.unsplash.com/photo-..."
tags: ["Tag1", "Tag2"]
---

Your markdown content here...
```

Posts appear automatically on the homepage (latest 3) and the `/blog` page.

## Chatbot Setup

1. Get an API key from [Anthropic Console](https://console.anthropic.com/)
2. Add to `.env.local`:
   ```
   ANTHROPIC_API_KEY=sk-ant-api03-...
   ```
3. The chatbot reads all your config data to answer questions about you
4. It politely redirects off-topic questions

## Contact Form

The contact form sends email via SMTP using a server-side API route (`/api/contact`).

### Setup

1. Copy SMTP variables from `.env.example` into `.env.local`
2. Configure your mail provider:

**Gmail (easiest for testing)**

1. Enable 2FA on your Google account
2. Create an [App Password](https://myaccount.google.com/apppasswords)
3. Add to `.env.local`:

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-char-app-password
CONTACT_TO_EMAIL=your-email@gmail.com
CONTACT_FROM_EMAIL=your-email@gmail.com
```

**Other providers** (SendGrid, Mailgun, Outlook, etc.) — use their SMTP host, port, and credentials.

### Behavior

- Without SMTP env vars, the form shows an error (no fake success)
- Messages are sent to `CONTACT_TO_EMAIL` with reply-to set to the visitor's email
- Submissions faster than 2 seconds are rejected (basic bot protection)

### Production (Vercel)

Add the same SMTP environment variables in your Vercel project settings under **Environment Variables**.

## Theme

Dark mode is the default. Users can toggle light/dark via the navbar button. Theme preference is persisted in localStorage.

## Deployment (Vercel)

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Portfolio ready for Vercel"
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git push -u origin main
```

### 2. Import on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repo.
2. Vercel auto-detects **Next.js** (see `vercel.json`).
3. Add **Environment Variables** (Production + Preview):

| Variable | Required | Notes |
|----------|----------|-------|
| `GROQ_API_KEY` | Yes | Chatbot |
| `MONGODB_URI` | Yes | Include `/portfolio` in URI path |
| `AUTH_SECRET` | Yes | Long random string (32+ chars) |
| `ADMIN_USERNAME` | Yes | Admin login |
| `ADMIN_PASSWORD` | Yes | Admin login |
| `NEXT_PUBLIC_SITE_URL` | Yes | `https://your-domain.vercel.app` |
| `IMAGEKIT_PRIVATE_KEY` | Yes* | Admin image uploads |
| `IMAGEKIT_PUBLIC_KEY` | Yes* | Admin image uploads |
| `IMAGEKIT_URL_ENDPOINT` | Yes* | Admin image uploads |
| `SMTP_HOST` | Yes | Contact form email |
| `SMTP_PORT` | Yes | Usually `587` |
| `SMTP_SECURE` | Yes | `false` for Gmail |
| `SMTP_USER` | Yes | Gmail address |
| `SMTP_PASS` | Yes | Gmail app password |
| `CONTACT_TO_EMAIL` | Optional | Defaults to `SMTP_USER` |
| `CONTACT_FROM_EMAIL` | Optional | Defaults to `SMTP_USER` |

\*ImageKit only needed if you use admin image uploads.

### 3. MongoDB Atlas

In Atlas → **Network Access**, allow `0.0.0.0/0` (or Vercel IPs) so serverless functions can connect.

### 4. Seed production database (once)

Run locally against your production `MONGODB_URI`:

```bash
npm run seed
```

Then log in at `https://your-site.vercel.app/admin/login`.

### 5. Deploy via CLI (optional)

```bash
npx vercel login
npx vercel link
npx vercel --prod
```

`vercel.json` sets the **Mumbai (`bom1`)** region, security headers, and longer timeouts for chat/contact/upload API routes.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Customization Tips

- **Colors**: Edit CSS variables in `app/globals.css` (`--primary`, `--accent`)
- **Fonts**: Change fonts in `app/layout.tsx` (uses Geist by default)
- **Sections**: Reorder sections in `app/page.tsx`
- **Images**: Place local images in `public/` and reference as `/image.jpg`
- **Resume**: Add your PDF to `public/resume.pdf`

## License

MIT — customize freely for your own portfolio.
