// Search overrides for blog posts that already get Google impressions (Search Console, last 28 days to 2026-11-30).
// The Wix post title is long and gets clipped in results, so these set the <title>, meta description, a short answer
// shown above the post body (for the featured snippet / AI answers) and FAQs that match the exact queries people search.
// Timing guidance matches Jae's landing-page copy: palm roll 4-6 weeks, interlocking 6-10 weeks.

export type BlogSeo = {
  title: string;
  description: string;
  answer: string;
  faqs: { q: string; a: string }[];
  cta?: { label: string; href: string };
};

export const blogSeo: Record<string, BlogSeo> = {
  // 3,356 impressions, 17 clicks (0.51% CTR), avg position 7.5. Queries: "how often should you retwist locs" and 40+ variants.
  'how-often-should-you-retwist-locs-signs-it-is-time-for-maintenance': {
    title: 'How Often Should You Retwist Locs? Starter & Mature Guide',
    description:
      'Retwist every 4–6 weeks with palm rolling, 6–10 weeks with interlocking. When to get your first retwist on starter locs, and signs you waited too long.',
    answer:
      'Retwist locs every 4 to 6 weeks if they are palm rolled and every 6 to 10 weeks if they are interlocked. Starter locs get their first retwist about 4 to 6 weeks after install. Retwisting more often than that thins the root over time.',
    faqs: [
      {
        q: 'How often should you retwist starter locs?',
        a: 'Every 4 to 6 weeks for palm-rolled or two-strand starter locs, and every 6 to 10 weeks for interlocked starter locs. Do not wash for the first two weeks after install.',
      },
      {
        q: 'When should I get my first retwist?',
        a: 'About 4 to 6 weeks after your starter locs are installed. Coming in sooner pulls on the new root before it has settled.',
      },
      {
        q: 'How often should you retwist mature locs?',
        a: 'Mature palm-rolled locs usually need a retwist every 4 to 6 weeks. Larger locs, slower growth or interlocked locs can go 6 to 10 weeks.',
      },
      {
        q: 'Can you retwist locs too often?',
        a: 'Yes. Retwisting every week or two puts repeated tension on the same root and causes thinning and breakage over time.',
      },
      {
        q: 'How much is a loc retwist?',
        a: 'Retwist pricing depends on loc count, length and style added. Current prices are listed on the services page and confirmed before your appointment starts.',
      },
    ],
    cta: { label: 'Book a loc retwist', href: '/loc-retwist-and-palm-roll' },
  },
  // 756 impressions, 8 clicks (1.06%), position 7.1. Queries: "palm roll locs vs interlocking", "palm rolling vs interlocking".
  'palm-roll-vs-interlocking-loc-maintenance': {
    title: 'Palm Roll vs Interlocking Locs: Which Is Better? | Jae Stylez',
    description:
      'Palm rolling holds 4–6 weeks, interlocking 6–10 weeks. Compare the two loc methods, and see whether you can switch from interlocking to palm rolling.',
    answer:
      'Palm rolling wraps new growth around the loc and holds 4 to 6 weeks. Interlocking pulls the loc through its own root and holds 6 to 10 weeks, through washing and workouts. Palm rolling is gentler and easier to change later; interlocking lasts longer between visits but is hard to reverse.',
    faqs: [
      {
        q: 'Is palm rolling better than interlocking?',
        a: 'Neither is better for everyone. Palm rolling suits most clients who can come in every month. Interlocking suits active clients, fine hair, or anyone who can only book every 2 to 3 months.',
      },
      {
        q: 'Can you switch from interlocking to palm rolling?',
        a: 'Yes, but it takes time. The interlocked sections stay in the loc and the new growth is palm rolled from that point on. Book a consultation first so the switch is planned.',
      },
      {
        q: 'What does palm rolling mean?',
        a: 'Palm rolling is rolling each loc between the palms with a light product so the new growth at the root twists into the loc. No tools go through the hair.',
      },
    ],
    cta: {
      label: 'Compare maintenance services',
      href: '/interlocking-loc-maintenance',
    },
  },
  // 315 impressions, 3 clicks (0.95%), position 7.1.
  'houston-humidity-natural-hair': {
    title: 'Houston Humidity & Natural Hair: How to Fight Frizz',
    description:
      'Why Houston humidity frizzes natural hair, silk presses and fresh retwists, and the styles and products that hold up in Gulf Coast weather.',
    answer:
      'Houston humidity puts moisture back into the hair shaft, which makes silk presses revert and fresh retwists loosen faster. Protective styles, interlocked locs and water-based, alcohol-free products hold up best.',
    faqs: [
      {
        q: 'Why does my silk press frizz in Houston?',
        a: 'Humid air reverses the straightening. Wrap at night, avoid water-heavy products and plan a protective style for the most humid weeks.',
      },
      {
        q: 'Which natural styles last in Houston weather?',
        a: 'Locs, two-strand twists with a braided base, goddess locs and other protective styles hold up better than heat-styled looks in humid months.',
      },
    ],
    cta: { label: 'See protective styles', href: '/hair-styles' },
  },
  // 115 impressions, 3 clicks (2.61%), position 6.2.
  'how-to-choose-starter-loc-size': {
    title: 'How to Choose Your Starter Loc Size (Small, Medium, Large)',
    description:
      'Small, medium or large starter locs? How loc size changes install time, price, maintenance and the way your locs look in five years.',
    answer:
      'Pick starter loc size by your hair density and how you want locs to look when mature. Small locs give more styling options but take longer to install and maintain. Large locs install faster and cost less but have fewer styling options. Medium is the most common choice.',
    faqs: [
      {
        q: 'Do starter locs get bigger?',
        a: 'Locs can thicken slightly as they mature, but the size is set by the parting at install. Choose the size you want long term.',
      },
      {
        q: 'How much do starter locs cost?',
        a: 'Starter loc pricing depends on size and length. Smaller locs take more time, so they cost more. Current prices are on the services page.',
      },
    ],
    cta: { label: 'Book starter locs', href: '/starter-locs' },
  },
};

export const getBlogSeo = (slug: string): BlogSeo | undefined => blogSeo[slug];
