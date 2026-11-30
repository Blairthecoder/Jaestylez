# Jae Stylez growth runbook

What was built in the growth PR, what still needs setting up outside the code, and how to measure it.

## Setup checklist (blockers first)

| # | Task | Owner | Where | Status |
|---|---|---|---|---|
| 1 | Create GA4 property, copy the Measurement ID (G-XXXXXXX) | Blair | analytics.google.com | Needed |
| 2 | Add `NEXT_PUBLIC_GA_ID` env var, redeploy | Blair | Netlify > Site configuration > Environment variables | Needed |
| 3 | Mark key events in GA4: `book_click`, `phone_click`, `booking_confirmed`, `reminder_signup`, `quiz_complete`, `calendar_add`, `product_click`, `upsell_click` | Blair | GA4 > Admin > Events | After first data |
| 4 | Link GA4 to Search Console | Blair | GA4 > Admin > Product links | Needed |
| 5 | Turn on Netlify Forms email notifications for `loc-reminder` | Blair | Netlify > Forms > Notifications | Needed |
| 6 | Reminder sending (see below) | Jae + Blair | Wix Automations or Netlify > Zapier | Needed |
| 7 | Confirm microloc retie interval (site uses 6–8 weeks) and instant loc interval (8–10 weeks) | Jae | `app/content/loc-methods.ts` | Confirm |
| 8 | Decide on a new-client offer (or none) | Jae | `newClientOffer` in `app/site-data.ts` | Optional |
| 9 | Publish the 4 blog drafts in Wix (`docs/blog-drafts/`) | Jae / Blair | Wix Blog | Ready |
| 10 | Request indexing: `/pricing/`, `/retwist-calculator/`, `/loc-quiz/`, `/micro-locs/`, top 4 blog posts | Blair | Search Console > URL inspection | After deploy |

## What the site now does

| Feature | URL | Purpose |
|---|---|---|
| GA4 + auto event tracking | site-wide | Tracks book clicks, calls, emails, directions, first-touch UTM source |
| Mobile Call / Book bar | site-wide (phones) | 82% of search traffic is mobile |
| Price guide + price FAQ schema | `/pricing/` | 139 impressions / 0 clicks; price searches with no landing page |
| Price tables on service landing pages | `/loc-retwist-and-palm-roll/#prices` etc. | Live Wix prices in crawlable HTML |
| Retwist schedule calculator | `/retwist-calculator/` | Targets the "how often to retwist locs" cluster, collects reminder signups, adds dates to calendar |
| Loc method quiz | `/loc-quiz/` | Turns "palm roll vs interlocking" / "starter vs instant" research into bookings |
| New-client landing page (noindex) | `/new-clients/` | Destination for bio links, GBP posts, paid social |
| Post-booking rebook + review ask | `/booking-confirmed/` | Next-visit dates, reminder signup, Google review link |
| Review short link | `/review` | Use in texts, receipts and a QR card at the station |
| Blog search overrides | top 4 posts | Shorter titles, short-answer box, FAQ schema |
| Gallery image schema | `/hair-styles/` | Google Images credit for Jae's photos |
| Microlocs / comb out titles | `/micro-locs/`, `/services/loc-comb-out/` | "microlocs houston", "loc comb out" queries |

## Reminder sending

The site collects reminder signups in Netlify Forms (`loc-reminder`: name, email, phone, method, next-date, source). Pick one way to send:

1. **Simplest (no tools):** Netlify emails each signup to Jae. She adds the next-date to her phone and texts the client 3 days before.
2. **Recommended:** Wix Automations. Trigger: *Booking confirmed*. Action: email 4 weeks later (palm roll) / 7 weeks later (interlocking) with the booking link. That covers every Wix booking, whether or not the client signed up on the site.
3. **Scaled:** Zapier from Netlify Forms to Google Sheets + a delayed email or SMS (Twilio / SimpleTexting) on `next-date` minus 3 days.

Reminder copy (email or text):

> Hi {name}, it's Jae Stylez. Your {method} is due starting {next-date}. Book your spot: https://iamjaestylez.com/services/?utm_source=reminder&utm_medium=sms&utm_campaign=rebook#book. Reply STOP to opt out.

## Review requests

- Text after every appointment: "Thank you for coming in today! If you have a minute, a Google review helps a lot: https://iamjaestylez.com/review"
- Print a QR code for `https://iamjaestylez.com/review` at the station.
- Reply to every review within 48 hours.
- Once the review count and average are confirmed, add `aggregateRating` to `app/lib/schema.ts`.

## KPIs to watch (monthly)

| Metric | Source | Baseline (Nov 2026) | 90-day target |
|---|---|---|---|
| Organic clicks | GSC | 66 / 28 days | 200 |
| Retwist post CTR | GSC | 0.51% | 2.5% |
| `/pricing/` clicks | GSC | 0 | 20 |
| `book_click` events | GA4 | not tracked | baseline set |
| `booking_confirmed` events | GA4 | not tracked | baseline set |
| Reminder signups | Netlify Forms | 0 | 25 |
| Google reviews (new / month) | GBP | ? | +6 |

Note: Wix sends visitors back to `/booking-confirmed/` after checkout. If a visitor abandons checkout but Wix still redirects, `booking_confirmed` slightly overcounts. Cross-check against Wix Bookings totals monthly.

## Priorities from booking data (Wix orders report, Nov 2026)

| Service | Orders | Site change |
|---|---|---|
| Retwist (Only, + two strands, Loc Knot Bob) | 40 of 58 (~69%) | Home hero "Book a retwist" goes straight to Retwist Only booking; Most Booked cards on home and /services; footer leads with retwist |
| Man Bund simple half shaved | 6 | New `/mens-locs` page with live men's prices, FAQ and Service schema; in nav, footer and price guide |
| Micro Loc Retie 9–10 weeks | 4 | Reminders and calculator steer microloc clients to 6–8 weeks |
| Retwist style upsell | 12 of 40 retwists had a style | "Add a style to your retwist" block on the retwist page; style options shown in the booking summary when Retwist Only is picked (`upsell_click` event) |

Update the most-booked list in `app/content/top-services.ts` each quarter from Wix > Analytics > Bookings.

**Needed:** 3–5 photos of men's locs and man bun styles for `/mens-locs` (currently uses a loc roots photo and a men's braids photo).

## Product sales

**On the site now**
- "Keep your retwist fresh" product cards (Lox Box, Crown Control, Growth Tonic) on: retwist, interlocking, starter, instant and microloc pages; `/mens-locs`; `/retwist-calculator`; `/booking-confirmed`; loc-related blog posts. Clicks tracked as `product_click`.
- Product pages: "Pairs well with" cross-sell and a link to the retwist calculator.
- Product titles and descriptions rewritten for "lox box", "crown gel", "water based gel for locs" and "growth tonic" searches; Product schema now includes category and condition.
- Lead product order is set in `LEAD_PRODUCTS` in `app/components/product-pairing.tsx`. Reorder once product sales by item are pulled from Wix.

**Wix setup (turns on site messaging automatically)**
1. **Local pickup:** Wix Stores > Shipping & fulfillment > add Pickup at 630 Murphy Rd Ste 211. Then set `store.localPickup = true` in `app/site-data.ts` so product cards and pages say "pick it up at your next appointment".
2. **Retwist Aftercare Kit:** create a product in Wix Stores (e.g. Crown Control + Growth Tonic + Lavender Rose Water at a small bundle discount). Then set `store.kitSlug` to its slug; every product block links to it.
3. **Google Merchant Center (free listings):** create an account, verify iamjaestylez.com, connect via Wix (Marketing Integrations > Google) or add products from the site's Product schema. Product snippets already show in search.

**In the salon**
- After each appointment, text: "Thanks for coming in today! Here's what I used on your hair: https://iamjaestylez.com/shop/?utm_source=sms&utm_medium=text&utm_campaign=used_today. Leave a quick review too: https://iamjaestylez.com/review"
- Keep the Lox Box on the station with a QR code to `/shop`.

**Reminder emails:** add one line to each rebooking reminder: "Running low on Crown Control or Growth Tonic? Grab it before your visit: https://iamjaestylez.com/shop/?utm_source=reminder&utm_medium=email&utm_campaign=rebook_products"
