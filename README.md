# serioussilly studio website

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP, Zod and Nodemailer. The design plan is in [docs/DESIGN-PLAN.md](docs/DESIGN-PLAN.md).

## Before launch

The site works today, but these need facts only the studio has.

| Needed | Where it goes |
|---|---|
| Real projects, replacing the samples | `content/projects.ts` |
| Gmail App Password | `GMAIL_APP_PASSWORD` |
| Production domain | `NEXT_PUBLIC_SITE_URL` |
| Upstash Redis details (recommended) | `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` |
| Social profiles | `socials` in `content/studio.ts` |
| Team members | `content/team.ts` |
| Legal review of the drafts | `app/privacy/page.tsx`, `app/terms/page.tsx` |

**Please confirm these, which we wrote for you:** the five services and the process steps (`content/services.ts`), the introduction on the home page, the studio story, manifesto and values (`content/studio.ts`), and the budget ranges in US dollars (`lib/contact-schema.ts`).

### Sample entries on the site

All are fictional, labelled "Sample" wherever they appear, left out of the sitemap and marked `noindex`.

- Projects: Loose Marbles (named after the brand kit's fictional example), One More Try, Queue Jumper, The Last Bounce, Sprung

Their pictures are brand kit illustrations, not film stills.

## Run it locally

Needs Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Other commands: `npm run typecheck`, `npm run lint`, `npm run build`, `npm start`.

## Environment variables

| Name | Purpose |
|---|---|
| `GMAIL_USER` | Gmail account that sends the enquiries |
| `GMAIL_APP_PASSWORD` | App Password for that account. Never the normal password |
| `CONTACT_TO_EMAIL` | Inbox that receives enquiries. Defaults to `GMAIL_USER` |
| `NEXT_PUBLIC_SITE_URL` | Public address without a trailing slash. Used at build time for canonical links, share images and the sitemap |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Shared rate limiting |
| `SMTP_TEST_PORT` | Local testing only: sends mail to a catcher on this computer instead of Gmail. Ignored on Vercel. The two `GMAIL_` values still need any placeholder text |

Without `GMAIL_APP_PASSWORD` the form tells visitors their message was not sent and offers the email address.

### Create a Gmail App Password

1. Sign in to the Gmail account that will send the messages.
2. Open https://myaccount.google.com/security and turn on **2-Step Verification**. App Passwords do not exist without it.
3. Open https://myaccount.google.com/apppasswords.
4. Name it "serioussilly website" and choose **Create**.
5. Copy the 16 characters into `GMAIL_APP_PASSWORD`. Spaces do not matter.

Changing the account's Google password cancels its App Passwords, so create a new one afterwards.

### Rate limiting

The form accepts five messages per visitor per hour. Serverless hosts run many short-lived copies of the site, and each has its own memory, so a counter in memory is easy to slip past. The site therefore counts in Upstash Redis, which every copy shares over HTTP. Create a free database at https://upstash.com and paste its REST URL and token. Visitor IP addresses are hashed before they are stored and expire after an hour.

Without Upstash, or if it is down, the site falls back to a counter in memory. That is reliable on a single long-running server and only a partial brake on serverless hosting.

The visitor's address comes from `x-forwarded-for`, which Vercel sets itself. On another host, make sure your proxy overwrites that header instead of passing on what the visitor sent.

## Add a project

Add an object to the list in `content/projects.ts`. TypeScript points out anything missing, and `content/types.ts` explains each field.

- Order in the file is order on the site. `featured: true` puts it on the home page.
- Leave out `sample`. That removes the label and opens the page to search engines.
- Put pictures in `public/work/<slug>/` and use `{ kind: "image", src, alt, width, height }` for the cover or gallery. A picture on a flat background or a cut-out PNG suits the poster layout best.
- `trailer` takes an MP4 with a poster image and a written description. Add `captions` (a WebVTT file) whenever there is speech.
- Name a client only with their permission.

## Add a product

The shop is closed while `content/products.ts` is empty: no menu link, no home page section, and `/shop` is not found. The first product brings it all back. Review the wording in `app/shop/page.tsx` when that happens.

Add an object to `content/products.ts`. Set `checkoutUrl` to the Gumroad, Lemon Squeezy or Stripe page and the button becomes "Get the tool" or "Get the course". Without it the button is "Ask about this" and opens the contact form with the product filled in.

## Deploy

On Vercel:

1. Push this folder to a Git repository and import it at https://vercel.com/new. The defaults are right.
2. Add the environment variables above, with `NEXT_PUBLIC_SITE_URL` set to the final domain.
3. Deploy, add the domain, then send one test message through the live form and reply to it.

Any host that runs Node.js also works with `npm run build` and `npm start`. Static export does not, because of the contact form.

## Where things are

```
app/          Routes, metadata, contact action, global styles and tokens
components/   Shared primitives in ui/, brand drawings in scenes/, then one folder per area
content/      Everything the studio edits
lib/          Bounce physics, mail, rate limiting, validation, metadata
assets/fonts  Brand fonts and their licences
```

Colours and type live in `@theme` at the top of `app/globals.css`. Set `data-field="ink"` (or `tangerine`, `lilac`, `vanilla`) on a section and its text and drawings follow.

## Design and engineering decisions

**Extending the brand**

- **Errors have no red.** The palette has none, and the guide says to pair status colour with a label or icon. Errors use an Ink message with a Tangerine "!" and a thick field edge.
- **Hover is Lilac, focus is a 3 px outline.** Both come from the kit's button file. Disabled is Graphite.
- **Type scales between the kit's sizes** instead of jumping at 600 px, so tablets get something in between.
- **The home page headline is larger than the kit's 98 px.** The kit's own Website Hero artwork does the same.
- **Phones show the wordmark** in the header, because the horizontal logo may not go below 256 px.
- **Fonts are the kit's files,** converted to WOFF2 with Latin characters only.

**Content**

- **The studio tells and animates stories.** Brand Kit v1.0 describes a game studio, so its story, manifesto, values and share image text were rewritten. The name, tagline and look are unchanged.
- No invented clients, testimonials, awards, statistics or people. The team section and social links stay hidden until filled in.
- Sample pages are `noindex`, so Lighthouse gives them a lower SEO score. That ends when the `sample` flag goes.

**Engineering**

- **Prediction and flight share one simulation** (`lib/bounce.ts`), which is why Serious mode is always right.
- **`cacheComponents` is off.** All content is local, so pages are already static. The shop and work lists render per request so a shared filter link arrives filtered.
- **The hero footage alternates.** The clips listed in `components/home/HeroVideo.tsx` play in order and start again. Each needs `<name>.mp4` and `<name>_mobile_720p.mp4` in `public/media`; phones download only the 720p files. Footage pauses off screen and does not start by itself when reduced motion is on. The first clip also needs a poster made from its first frame.
- **There is no `loading.tsx`.** It would hide page content from visitors whose JavaScript fails. The ball in the navigation bounces while a page loads instead.
- **Honeypot hits report a failure,** never a success, in case a browser filled the hidden field for a real person.
- **Lists filter without JavaScript** because the filters are links.
