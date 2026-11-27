# College Predictor

**Your rank. Your possibilities. Your next chapter.**

An independent, free planning tool for exploring **NIT, IIIT and GFTI** programs through historical JoSAA and CSAB cutoffs. Compare options, create a preference list and export it for your counselling preparation.

[Open the app](https://jee.qzz.io) · [JoSAA predictor](https://jee.qzz.io/josaa) · [CSAB predictor](https://jee.qzz.io/csab)

![Illustrative engineering campus](public/images/campus-horizon.webp)

## What you can do

- Match historical cutoffs to your CRL, category, gender and home-state quota.
- Compare JoSAA and CSAB in separate workflows; optionally supply a category rank for JoSAA reserved seats.
- Filter by institute type, state, branch group, degree, duration and chance band.
- Sort by cutoff, available NIRF rankings, median salary or placement percentage.
- Open institute details and charts only when you need them.
- Save programs, add notes, reorder preferences and export text or print to PDF.
- Keep JoSAA and CSAB choice lists separately in your browser.

**Scope:** the current API excludes IITs from prediction results. High/medium/low are heuristic cutoff bands, not calibrated probabilities or admission guarantees. The app does not submit choices to official portals. Report coverage and years vary; consult linked source reports and [JoSAA](https://josaa.nic.in) / [CSAB](https://csab.nic.in) before making final decisions.

## Architecture

```text
Next.js static export → Cloudflare Pages → Browser
                                            │ signed POST request
                                            ▼
                         college-predictor-api.creatifying.workers.dev
                                            │
                                            ▼
                                      Cloudflare D1
```

| Component | Location / configuration |
| --- | --- |
| Public website | `https://jee.qzz.io` |
| Pages project | `collegepredictor` (`collegepredictor-e88.pages.dev`) |
| API Worker | `https://college-predictor-api.creatifying.workers.dev` |
| API base URL | `src/lib/api-client.ts`, overridden by `NEXT_PUBLIC_API_URL` at build time |
| Static output | `out/` |
| Worker source and D1 binding | `api-worker/` |
| NIRF report data | `src/data/nirf_data.json` |
| Image assets and generation prompts | `public/images/` and `public/images/manifest.json` |

The frontend is fully static. Predictions run in the existing Worker; Pages needs no database binding. This Cloudflare Pages project uses **direct uploads**, so a GitHub push alone does not deploy it.

## Local development

Use **Node.js 22.12+** (Node 22 LTS recommended) and npm. No local database is needed to run the frontend against the deployed API.

```bash
git clone https://github.com/creatifying/college-predictor.git
cd college-predictor
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The example environment file points to the production Worker. Set `NEXT_PUBLIC_API_URL=http://localhost:8787` to use a local Worker instead. This value is public, embedded in the build and must never contain credentials.

### Checks and production build

```bash
npm run typecheck   # frontend and Worker, with separate runtime types
npm test           # request signing, encrypted responses and error cases
npm run build      # generates the static site in out/
```

`npm ci` generates the Prisma client used by the optional seed tooling. Native SQLite tooling requires a supported Node version. Historical CSV files are not included in this repository; `scripts/seed.ts` requires your own correctly formatted source files under `data/`. Do not run seeding or schema initialization against an existing production database as part of a frontend deployment.

## Deployment

### Update the website

Authenticate with your own Cloudflare account, then build and upload:

```bash
npx wrangler login
npm ci
npm run typecheck
npm test
npm run build
npm run deploy:pages
```

The deploy script targets the existing `collegepredictor` project and its `main` production branch. It publishes to the existing Pages hostname and custom domain. Push the same source state to GitHub to keep the repository and deployed build aligned.

### Change the Worker URL

1. Set `NEXT_PUBLIC_API_URL=https://your-worker.your-account.workers.dev` in `.env.local` or your build environment. Omit the trailing API route.
2. Ensure the API allows the frontend origin and supports `/api/predict/josaa` and `/api/predict/csab`.
3. Run the checks, rebuild and upload `out/`. Static files cannot pick up changed environment variables without a rebuild.
4. Check both prediction routes and the Worker's `/api/health` endpoint.

### Work on the API

The Worker is deployed separately. Its checked-in D1 binding identifies the existing project database. For a fork, replace it with your own database before deploying.

```bash
# From the repository root
npx wrangler dev --config api-worker/wrangler.toml
# Configure the shared protocol key before deploying this source:
npx wrangler secret put API_SECRET_KEY --config api-worker/wrangler.toml
npx wrangler deploy --config api-worker/wrangler.toml
```

The current Worker source requires `API_SECRET_KEY` to match the client protocol in `src/lib/auth.ts`. Store the Worker value as a Cloudflare secret. Browser code can reveal any client-side key, including an obfuscated character array: **this handshake is not private authentication or strong anti-scraping protection**. HTTPS protects transport; real abuse prevention requires server-enforced limits or another server-side control. Never put account credentials in `NEXT_PUBLIC_*` variables.

## Data and privacy

Prediction requests send name, email, rank, category, gender and home state to the API. The Worker records these details in D1. Preference lists and notes are stored in localStorage on the user's device; clearing browser storage removes them. Do not commit user records, database exports, API tokens or environment secrets.

The existing database contained 128 institute records, 63,197 JoSAA cutoff rows and 13,114 CSAB cutoff rows when checked on 27 November 2026. These are database row counts, not evidence of complete current-year counselling coverage. This release changes presentation and API wiring; it does not refresh cutoff data or alter the prediction model.

## Chance-band logic

For a historical closing rank `C` and the relevant candidate rank `R`:

```text
High:   R <= C - min(10,000, C × 0.10)
Medium: R <= C + min( 5,000, C × 0.05)
Low:    R <= C + min(20,000, C × 0.20)
```

Rows outside these bounds are omitted. Smaller numerical ranks are better. Quotas, category seat types and gender eligibility are applied by the API. These bands are planning heuristics and do not estimate statistical admission probabilities.

## Visual assets

Ten original images were generated with OpenAI's built-in image-generation tool for this release. They depict fictional campuses, engineering fields, a library and student life; they do not identify real institutions. Optimized WebP files total approximately **897 KB**. The hero loads eagerly; supporting images load lazily. Prompts are preserved in [`public/images/manifest.json`](public/images/manifest.json).

## Changelog

### 0.2.0 — 27 November 2026

- Fixed the default API URL to the account-qualified `college-predictor-api.creatifying.workers.dev` endpoint and centralized request handling.
- Redesigned the homepage, navigation, footer and predictor introduction with a coherent teal/navy palette and responsive layouts.
- Generated and integrated 10 original, compressed WebP image assets with descriptive alternative text.
- Added keyboard-accessible native FAQs, skip navigation, visible focus styles and reduced-motion support.
- Added request timeout, duplicate-submit protection, clear network/HTTP/decryption errors and a successful zero-results state.
- Tightened form validation and prevented initial localStorage effects from overwriting saved choices before restoration.
- Deferred charts and institute-detail components, collapsed initial results, removed external font requests and unnecessary third-party button scripts.
- Switched the frontend to a static `out/` export for direct Cloudflare Pages deployment; removed the unused Pages/Prisma runtime bridge and obsolete adapter.
- Patched Next.js to 15.5.29, refreshed compatible dependencies, applied compatible dependency overrides and kept seed/database packages in development dependencies. Dependency audit reports no known vulnerabilities at release verification.
- Added API-client regression tests, separate frontend/Worker type checks, an environment example and reproducible deployment commands.
- Replaced unsupported accuracy claims and clarified prediction coverage, privacy and historical-data limitations.
- Rewrote setup, architecture, deployment and maintenance documentation.

## Maintainer

Built and maintained by [Umang Chourasia / creatifying](https://github.com/creatifying), with AI-assisted development. [Support the project](https://buymeacoffee.com/creatifying).

## License

No standalone license file is currently included. Contact the maintainer for reuse terms.
