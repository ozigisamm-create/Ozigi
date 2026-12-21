# AI Book Visibility & Marketing Specialist: Portfolio Website

A multi-page, statically generated website built with **Next.js (App Router), TypeScript and Tailwind CSS**. Every page has its own URL and loads directly.

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/services` | Services |
| `/process` | My Process (The Book Visibility System) |
| `/portfolio` and `/portfolio/<slug>` | Portfolio and individual case studies |
| `/insights` and `/insights/<slug>` | Articles |
| `/contact` | Contact form |
| `/privacy`, `/terms` | Legal pages (templates, see below) |

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev          # development server at http://localhost:3000
npm run build        # production build
npm start            # serve the production build
npm run lint
```

## Placeholders you must replace before launch

Nothing below was invented on your behalf. Each item is clearly marked on the site or in the code.

| What | Where |
| --- | --- |
| Your name / business name (shown as "Your Name") | `lib/site.ts` → `site.name` |
| Email address (currently `hello@example.com`) | `lib/site.ts` → `site.contact.email` |
| LinkedIn URL (and optional X / Instagram; set to `""` to hide) | `lib/site.ts` → `site.contact` |
| Response-time statement | `lib/site.ts` → `site.contact.responseTime` (make it something you can honestly keep) |
| Public site address | Environment variable `NEXT_PUBLIC_SITE_URL` (affects canonicals, sitemap, social images, structured data) |
| About page personal story and portrait | `app/about/page.tsx` (look for `<Placeholder` and the "Portrait placeholder" block) |
| Portfolio projects | `data/projects.ts`. The three projects are **fictional demonstrations** and are labelled as such on the site |
| Article drafts | `data/articles.ts`. The five articles are **demonstration drafts** (`demo: true`) and are labelled as such |
| Privacy Policy and Terms of Service | `app/privacy/page.tsx`, `app/terms/page.tsx`. Plain-language templates that have **not** been legally reviewed |
| Contact form delivery | Environment variable `CONTACT_FORM_ENDPOINT` (see below) |

Tip: search the project for `Placeholder`, `example.com`, `Your Name` and `demo: true` to find everything.

## Connecting the contact form

The form validates in the browser and again on the server (`app/api/contact/route.ts`). **Until you configure delivery it does not pretend to send**: visitors are told the message was not sent and are offered a "send from my email app" link.

To connect it, set one environment variable. Any service that accepts a JSON `POST` works (Formspree, Basin, Getform, a Zapier or Make webhook):

```
CONTACT_FORM_ENDPOINT=https://formspree.io/f/your-form-id
```

To use an SDK-based provider (Resend, Postmark, SendGrid), replace the `fetch` call in `app/api/contact/route.ts`. The route also includes a hidden honeypot field to deter bots. For heavier spam protection, add a CAPTCHA or rate limiting.

## Adding content

**A portfolio project.** Add an object to `projects` in `data/projects.ts`. The card, the case study page (`/portfolio/<slug>`) and the sitemap entry are created automatically.
- Set `kind: "client"` only for real, permitted client work. Fill `results` only with genuine, verifiable results.
- To use a real cover, add the image to `public/images/` and set `coverImage`. Without one, an elegant placeholder cover is drawn.

**An article.** Add an object to `articles` in `data/articles.ts`. Set `demo: false` once it is your own writing. Add an optional `image`; otherwise a generated editorial graphic is used.

**A service.** Edit `data/services.ts`. The Home, Services and footer lists update together.

## Deploying

The site is static apart from the contact API route, so any Next.js-capable host works.

**Vercel (simplest):**
1. Push the project to a Git repository and import it at vercel.com.
2. Add `NEXT_PUBLIC_SITE_URL` and `CONTACT_FORM_ENDPOINT` under Project Settings → Environment Variables.
3. Deploy, then attach your domain.

**Netlify, Render, a VPS, or any Node host:** run `npm run build`, then `npm start` (Node 20+). Set the same environment variables.

After launch, submit `https://your-domain/sitemap.xml` to Google Search Console and Bing Webmaster Tools.

## What is included

- Fully responsive layout, tested at mobile (390px), tablet (820px) and desktop (1440px) widths
- Sticky header with active-page indicator, mobile menu, skip link and visible focus states
- Per-page titles, descriptions, canonical URLs, Open Graph and Twitter/X cards, a generated share image, `sitemap.xml`, `robots.txt`
- JSON-LD structured data: `Person`, `ProfessionalService`, `ItemList` of services, `Article`, `BreadcrumbList`. No ratings, reviews or invented claims
- Self-hosted fonts (no third-party font requests), no analytics or tracking
- Motion that respects `prefers-reduced-motion`

## Known limitations

- No real client work, testimonials, portrait, or book-cover images are included; these must come from you.
- The legal pages are templates, not legal advice.
- No analytics are installed. If you add some, update the Privacy Policy.
- The contact form sends nothing until `CONTACT_FORM_ENDPOINT` is set.
