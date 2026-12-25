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

## Delivery charge
Every order shows a flat Rs. 200 delivery at cart and checkout, and the WhatsApp message carries `Delivery: Rs. 200` and the final total. The Weekly Dozen plan on its own keeps free delivery. Change the amount with `NEXT_PUBLIC_DELIVERY_FEE_RS` (then redeploy).

## Visitor tracking
- **Meta Pixel** (`NEXT_PUBLIC_META_PIXEL_ID`): PageView, ViewContent (product page), AddToCart, InitiateCheckout (checkout opened), Purchase (order prepared and WhatsApp opened, with the order ref; the customer still has to press Send), OrderSentConfirmed (customer tapped "I've sent my order"), Contact (any WhatsApp button). See them in Meta Events Manager.
- **Microsoft Clarity** (`NEXT_PUBLIC_CLARITY_ID`, free): session recordings and heatmaps. Custom events: ViewContent, AddToCart, InitiateCheckout, Purchase, OrderSentConfirmed, Contact. Custom tags for filtering recordings: `furthest_step` (1 viewed product ... 5 confirmed sent), `added_to_cart`, `product_added`, `checkout_started`, `order_placed`, `order_ref`, `order_value_rs`, `whatsapp_clicked`. Sessions with an order are marked to always be recorded.
- **Vercel Web Analytics** (`@vercel/analytics`, `<VercelAnalytics/>` in `app/layout.tsx`): turn on in Vercel > project > Analytics. Visitors, pages, referrers, devices on every plan. Custom events (Add to Cart, Checkout Started, Order Placed, Order Sent Confirmed, WhatsApp Click) show under Events on the Pro plan only. `.npmrc` sets `legacy-peer-deps` because the package lists optional Svelte/Vue peers that clash with this project's Vite version; they are never installed or used.
Base code is in `app/layout.tsx`; events are in `lib/track.ts`.

## Order backup (Google Sheet + email)
Every order is sent to your Google Sheet and emailed to you the moment the customer taps "Place order", before WhatsApp opens. Orders are no longer lost when a customer doesn't press Send. Setup: `docs/google-sheet-orders.gs` (steps at the top of the file), then set `ORDER_WEBHOOK_URL` and `ORDER_WEBHOOK_SECRET` in Vercel. If the sheet is unreachable, ordering still works.

## Clarity masking
Product names, prices, cart and order totals are marked `data-clarity-unmask` so they show in recordings. The checkout form is marked `data-clarity-mask`, so what customers type is never recorded.
