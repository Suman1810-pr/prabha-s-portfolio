# Prabha Parmar — Portfolio (Next.js · JavaScript · Tailwind)

One-page dark purple/neon portfolio. Next.js 14 (App Router), plain JavaScript (no TypeScript), Tailwind CSS,
Framer Motion, GSAP + Lenis, and lucide-react.

## Run it
```bash
npm install
# create .env.local with the variables described below
npm run dev                    # http://localhost:3000
npm run build && npm start     # production check
```

## Environment variables (`.env.local`)
| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used in metadata, sitemap, and robots.txt |
| `RESEND_API_KEY` | (Optional) Resend API key for contact emails; `RESEND_FROM` sets the sender |
| `FORMSPREE_ENDPOINT` | (Optional) Formspree form endpoint |
| `EMAIL_USER` / `EMAIL_PASS` | (Optional) SMTP credentials (defaults to Gmail SMTP: `smtp.gmail.com:465`) |
| `EMAIL_HOST` / `EMAIL_PORT` | (Optional) Custom SMTP host and port |
| `CONTACT_TO_EMAIL` | (Optional) Destination inbox; defaults to `EMAIL_USER` |

The contact route uses the first configured provider in this order: **Resend → Formspree → SMTP (nodemailer)**.
Without any provider, the form succeeds in development (logs the message) and returns 503 in production.
Gmail requires an [App Password](https://myaccount.google.com/apppasswords) for `EMAIL_PASS`.

## Folder structure
```
app/            layout.js (fonts, SEO metadata, JSON-LD) · page.js · globals.css
                sitemap.js · robots.js · manifest.js · icon.svg
                api/contact/route.js (contact form endpoint)
components/     Header, Hero, About, Skills, Experience, Services, Projects,
                SocialMedia, Contact, Footer, Preloader, SmoothScroll,
                StickySection, SectionBackdrop, ParticleDissolveButton,
                RevealText, Magnetic, CustomCursor, SplashCursor
                (plus additional animation components)
context/        ThemeContext.js
data/content.js ALL text, links, projects, socials (edit here)
lib/            gsap.js (reveal/wipe helpers), hooks.js (media-query hooks)
public/         resume.pdf, images/backgrounds/, images/projects/
```

## How to customize
1. **Resume**: replace `public/resume.pdf` (linked from the header and hero).
2. **Projects**: in `data/content.js` set each project's `description`, `techStack`, `liveUrl`, `githubUrl`, and `image`
   (put screenshots in `public/images/projects/`). Empty URLs hide their buttons.
3. **Social media designs**: set `image` for each tile in `socialMedia.tiles`.
4. **Social links**: fill `socials.github`, `socials.instagram`, `socials.facebook`. Empty ones stay hidden.
5. **SEO domain**: set `NEXT_PUBLIC_SITE_URL` (in `.env.local` and on Vercel) to your real domain.
6. **Contact form**: configure one of the mail providers listed above. The form collects name, email,
   mobile number, optional company, service interest, project subject, and project brief.
7. **Colors**: Tailwind theme tokens in `tailwind.config.js` (`brand.*`, `p1.*`, `p2.*`).

## Deploy to Vercel
1. Push the project to GitHub.
2. On vercel.com choose **Add New -> Project** and import the repo (Next.js is auto-detected).
3. Add the environment variables from `.env.local` in Vercel → Settings → Environment Variables.
4. Click **Deploy**, then add your custom domain under Settings → Domains and update `NEXT_PUBLIC_SITE_URL`.

## Performance and accessibility notes
- Custom cursor and fluid simulation are desktop-only and respect `prefers-reduced-motion`.
- Semantic landmarks, skip link, keyboard-accessible project cards and menu, visible focus rings.
- Run Lighthouse on your deployed URL to confirm your scores.
