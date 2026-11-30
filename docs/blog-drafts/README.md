# Blog drafts for Wix

Publish in Wix Blog (the site pulls posts from Wix at build time). Jae should read each draft and correct anything that does not match how she works before it goes live.

| File | Target query (GSC) | Slug to use in Wix | Links to add |
|---|---|---|---|
| `when-to-get-your-first-retwist.md` | when should i get my first retwist, how often to retwist starter locs | `when-to-get-your-first-retwist` | /starter-locs, /retwist-calculator, retwist post |
| `how-to-maintain-locs-between-retwists.md` | how to maintain locs in between retwist, how long is a retwist supposed to last | `how-to-maintain-locs-between-retwists` | /shop (Lox Box), /retwist-calculator |
| `retwist-styles-barrels-petals-ropes.md` | barrels retwist, retwist barrels, retwist styles | `retwist-styles-barrels-petals-ropes` | /loc-retwist-and-palm-roll#prices, /hair-styles |
| `starter-locs-houston-cost-and-what-to-expect.md` | starter locs houston, starter loc prices, large starter locs | `starter-locs-houston-cost-and-what-to-expect` | /starter-locs#prices, /loc-quiz, starter loc size post |

After publishing each post:
1. Add a search override in `app/content/blog-seo.ts` (title, description, short answer, FAQs) using the SEO title and meta below.
2. Add the slug to the matching rule in `app/content/blog-related.ts` if the post needs different related links.
3. Request indexing in Search Console.

Schedule: one post every two weeks, in the order listed.
