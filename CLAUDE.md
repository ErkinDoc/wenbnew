# drerkin.eu — rules for changes

Vite + React SPA, prerendered to static HTML at build (`scripts/prerender.mjs`), hosted on Vercel.

## After changing page content
- Run `npm run dates` and commit `src/content/page-dates.json`. It updates `dateModified`
  (schema.org, `article:modified_time`) and the sitemap `<lastmod>` only for pages whose content
  really changed. IndexNow (`.github/workflows/indexnow.yml`) then notifies search engines of
  exactly those URLs after the production deploy.
- A new page in the sitemap needs an entry: topic pages are picked up automatically
  (`src/content/fingerprints.ts`); other pages go into `FILE_PAGES` in `scripts/page-dates.mjs`.

## Structured data (JSON-LD)
- Entities live in `src/lib/schema.ts`: `Person` (`/#person`, the doctor) and `MedicalBusiness`
  + `Organization` (`/#business`, the practice). Do not add the `Physician` type.
- Person-only properties (education `alumniOf`, `knowsLanguage`) stay on Person; languages for
  contact go to `contactPoint.availableLanguage`. `medicalSpecialty` is not valid on MedicalBusiness.
- Name, address and profiles come from `src/lib/entity.ts` and must match the Google Business Profile.

## Content limits
- `<title>` ≤ 60 characters, meta description ≤ 155 characters.
- No license claims, no unverifiable numbers or testimonials, no "MUDr." title.
