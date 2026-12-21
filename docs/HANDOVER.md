# Operyx AI website: handover

## Deploy
1. Set the values from `.env.example`, then run `npm run build`.
2. Upload everything **inside** `dist/`, including the hidden `.htaccess`, to the web root. The existing `dist.zip` is from July and is out of date.
3. Open `/company/` and `/services/custom-ai-development/` directly and refresh each one. Both should load.

## Where to edit content
| Content | File |
| --- | --- |
| Company details, navigation | `src/lib/site.ts` |
| Partner claims and logos, methodology, technology, client engagements | `src/content/company.ts` |
| Services, solutions, industries | `src/content/services.ts`, `solutions.ts`, `industries.ts` |
| Solution demonstrations | `src/content/case-studies.ts` |

## Confirm before launch
- DPIIT wording matches the recognition certificate.
- Snowflake and Databricks partner status can be substantiated, with the exact designation from each partner portal. Logos stay off until `logo` is set.
- The Web3Forms key delivers to founders@operyxai.com. Send one real test enquiry.
- `NEXT_PUBLIC_GA_ID` is set. Analytics and the consent banner stay off without it.
- The privacy policy has had legal review, including retention periods.

## Deviations from the specification
- **Forms:** the site is static, so forms go to Web3Forms. Validation runs in the browser. There is no server-side validation, database/CRM storage, rate limiting or acknowledgement email of our own. `NEXT_PUBLIC_FORM_ENDPOINT` can point to a backend later; add its domain to `connect-src` in `public/.htaccess`.
- **URLs:** About stays at `/company/`; client projects and demos are sections of `/work/`. The addresses in the specification redirect there.
- **Photography:** none was supplied, so pages use diagrams.
- **Monitoring, uptime checks, backups, Search Console:** set up on the hosting and Google accounts.

## Checks run on 21 December 2026 (local Apache)
- `npm run dev` writes to `.next-dev/` and `npm run build` uses `.next/` and `dist/`, so the two do not interfere.
- 56 public pages load directly, with no broken links or anchors, and unique titles, descriptions and canonicals.
- Project, partnership and meeting forms tested with a simulated form service. No real enquiry was sent.
- Lighthouse on three pages (home, data engineering, contact): performance 100, accessibility 100, best practices 100, SEO 100. LCP 0.9 s or less, CLS 0. These are local results; measure again on the live site.
- No horizontal overflow on any of the 56 pages at 360, 390, 768, 1024, 1440 and 1920 px.
