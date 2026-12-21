# R&S Poultry Family Farm — storefront
1. `npm install`, copy `.env.example` to `.env.local`, fill values.
2. Create a Supabase project, run `supabase/schema.sql` in the SQL editor.
3. `npm run dev`. Keep `ORDER_TEST_MODE=true` until you approve go-live (no email/WhatsApp are sent in test mode and orders are flagged `is_test`).
4. Deploy: push to GitHub, import in Vercel, add the same env vars (never prefix secrets with NEXT_PUBLIC_).
## Status
Built: home, shop, product pages, persistent cart, COD checkout, server-side pricing, idempotent order save, rate limit, email + WhatsApp Cloud API notifications with status logging, order confirmation.
Not yet built: admin dashboard/auth, admin-editable prices & settings, contact form, slideshow, About/policy pages, SEO files, tests.
WhatsApp note: business-initiated Cloud API messages require an approved template (`WHATSAPP_TEMPLATE_NAME`).
## Checkout troubleshooting
Open `/api/health` on your deployed site: it shows which env vars exist (true/false), whether the service key is really a service key, and whether the `orders` table is reachable. Server logs (Vercel > Logs) print `[orders] ...` lines with the failing step.
Banners: edit `lib/hero.ts` (`approved:true`) to show the two supplied banners once you approve the claims they contain.

## Ordering (WhatsApp only, no database)
Orders are validated and priced on the server, then the customer opens a prefilled WhatsApp message to +92 331 4497788 and presses Send. Nothing is stored. Set `NEXT_PUBLIC_DELIVERY_DAYS` in Vercel (then redeploy) to the days you deliver weekly plans.
Tests: `npx tsx tests/logic.test.ts` (pricing/messages) and `npm run test:ui` (component tests).
