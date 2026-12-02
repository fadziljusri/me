# [fadziljusri.com](https://fadziljusri.com/)

Personal website of Fadzil Jusri, Full-Stack Software Engineer.

Built with [Nuxt 4](https://nuxt.com) (Vue 3) and [Tailwind CSS 4](https://tailwindcss.com), prerendered to static HTML and hosted on [Netlify](https://www.netlify.com).

## Requirements

Node.js 24.15 or later. With nvm, run `nvm use` to pick up `.nvmrc`.

## Development

```bash
npm install          # install dependencies
npm run dev          # dev server with hot reload at http://localhost:3333
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server at http://localhost:3333 |
| `npm run generate` | Prerender the static site into `.output/public` |
| `npm run preview` | Serve `.output/public` at http://localhost:4173 |
| `npm run lint` | ESLint (`@nuxt/eslint`) |
| `npm run typecheck` | Vue and TypeScript type checking (`vue-tsc`) |
| `npm test` | Playwright tests against the generated site (run `generate` first) |
| `npm run validate` | Lint, typecheck, generate and test in one go |

The first time you run the tests, install the browser engines:

```bash
npx playwright install chromium firefox webkit
```

The tests cover responsive layout (15 viewports from 320px to 1920px, including both sides of each breakpoint), keyboard navigation and the mobile menu, axe-core WCAG 2.2 A/AA checks, 200% text reflow, reduced motion, rendering without JavaScript, the experience calculation and content accuracy, including the permanent resume URL. Screenshots are saved to `test-results/screenshots/`.

## Editing content

All professional details (title, career history, skills, certification, education, links) live in [`app/data/profile.ts`](app/data/profile.ts). Change them there, not in the components.

- **Years of experience** are calculated live from the career start date (October 2017) by [`app/utils/experience.ts`](app/utils/experience.ts), so the number updates by itself every October.
- **Resume link:** `profile.resumeUrl` points at the permanent Google Drive file. Update the PDF through Drive's *Manage versions* so the URL never changes. Don't replace it with a local file or a new Drive link.

## Deployment (CI/CD with Netlify)

Netlify builds and deploys the site automatically from GitHub. The build settings live in [`netlify.toml`](netlify.toml), so they are versioned with the code.

### How a deploy works

1. You push to the production branch on GitHub (`master`).
2. Netlify installs dependencies with Node 24 and runs the build command:
   ```bash
   npm run lint && npm run typecheck && npm run generate
   ```
   If lint or typecheck fails, the build fails and **the live site stays on the previous deploy**.
3. Netlify publishes `.output/public` to its CDN. Cloudflare sits in front of Netlify for `fadziljusri.com`.

Pull requests get a **Deploy Preview**: Netlify builds the branch and comments on the PR with a unique preview URL, so you can review changes before merging. Pushes to other branches can get **Branch Deploys** if they're enabled in the Netlify UI.

The Playwright tests don't run on Netlify, because the build image doesn't include the browser engines. Run `npm run validate` locally before pushing.

### What netlify.toml sets

| Setting | Value |
|---|---|
| Build command | `npm run lint && npm run typecheck && npm run generate` |
| Publish directory | `.output/public` |
| Node version | 24 (`NODE_VERSION`, matches `.nvmrc`) |
| `/_nuxt/*` | Cached for one year (file names are content-hashed) |
| `/fonts/*` | Cached for one year |
| `/images/*` | Cached for one week |
| `/sw.js` | `no-cache`, so returning visitors pick up new deploys |
| All pages | `X-Content-Type-Options` and `Referrer-Policy` headers |

`netlify.toml` overrides the build command and publish directory set in the Netlify UI.

### One-time Netlify setup

Check these in the Netlify dashboard under **Site configuration → Build & deploy**:

- **Repository:** `github.com/fadziljusri/me`.
- **Production branch:** `master`. The repository also has an older `netlify` branch from the 2021 site. If Netlify still deploys from that branch, switch it to `master`.
- **Build settings:** leave the build command and publish directory empty, or the same as above; `netlify.toml` takes precedence either way.
- **Deploy Previews:** enabled for pull requests.

### Rolling back

In the Netlify dashboard, open **Deploys**, pick an earlier successful deploy and choose **Publish deploy**. The site switches instantly with no rebuild.

### Deploying manually (optional)

With the [Netlify CLI](https://docs.netlify.com/cli/get-started/) linked to the site:

```bash
npm run generate
npx netlify deploy --dir=.output/public          # draft deploy with a preview URL
npx netlify deploy --dir=.output/public --prod   # production
```
