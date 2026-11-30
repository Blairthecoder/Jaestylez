// Maintenance intervals, matching Jae's landing-page guidance (palm roll 4-6 weeks, interlocking 6-10 weeks,
// instant/crochet 6-10 weeks, microloc retie by weeks since last visit). Used by the calculator, quiz and reminders.

export type LocMethod = {
  key: string;
  label: string;
  /** Question as people search it. */
  question: string;
  /** Recommended weeks between visits [earliest, latest]. */
  weeks: [number, number];
  /** Weeks after install for the first visit. */
  firstVisit: [number, number];
  href: string;
  bookHref: string;
  note: string;
};

export const locMethods: LocMethod[] = [
  {
    key: 'palm-roll',
    question: 'How often should palm-rolled locs be retwisted?',
    label: 'Palm roll / two-strand retwist',
    weeks: [4, 6],
    firstVisit: [4, 6],
    href: '/loc-retwist-and-palm-roll',
    bookHref: '/services?category=Loc%20Maintenance#book',
    note: 'Palm-rolled roots loosen faster with sweat, swimming and frequent washing.',
  },
  {
    key: 'interlock',
    question: 'How often should interlocked locs be maintained?',
    label: 'Interlocking',
    weeks: [6, 10],
    firstVisit: [6, 10],
    href: '/interlocking-loc-maintenance',
    bookHref: '/interlocking-loc-maintenance#prices',
    note: 'Interlocking holds through washing and workouts, so visits can be further apart.',
  },
  {
    key: 'instant',
    question: 'How often do instant locs need maintenance?',
    label: 'Instant / crochet locs',
    weeks: [8, 10],
    firstVisit: [6, 10],
    href: '/instant-locs',
    bookHref: '/instant-locs#prices',
    note: 'First maintenance at 6 to 10 weeks, then every 8 to 10 weeks.',
  },
  {
    key: 'microlocs',
    question: 'How often should microlocs be retied?',
    label: 'Microlocs (retie)',
    weeks: [6, 8],
    firstVisit: [4, 6],
    href: '/micro-locs',
    bookHref: '/services?category=Micro%20Locs#book',
    note: 'Microloc retie prices go by weeks since your last visit, so staying on schedule keeps the cost down.',
  },
];

export const getMethod = (key: string) =>
  locMethods.find((m) => m.key === key) ?? locMethods[0];
