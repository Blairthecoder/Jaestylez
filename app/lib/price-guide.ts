// Groups the live Wix Bookings menu into the price questions people search for ("retwist prices", "loc comb out
// price", "microlocs price", "how much are instant locs"). Prices always come from Wix at build time, never typed in.

import type { BookableService } from '@/app/lib/service-model';

export type PriceGroup = {
  key: string;
  label: string;
  /** FAQ question as people search it. */
  question: string;
  href: string;
  services: BookableService[];
  from: number | null;
  to: number | null;
};

type Def = {
  key: string;
  label: string;
  question: string;
  href: string;
  match: RegExp;
  exclude?: RegExp;
};

const DEFS: Def[] = [
  {
    key: 'mens',
    label: "Men's Locs & Braids",
    question: "How much are men's loc styles?",
    href: '/mens-locs',
    match: /\bman\b|\bmen\b|men's|man bund|man bun/i,
  },
  {
    key: 'retwist',
    label: 'Loc Retwist & Palm Roll',
    question: 'How much is a loc retwist?',
    href: '/loc-retwist-and-palm-roll',
    match: /retwist|palm roll/i,
    exclude: /interlock|micro/i,
  },
  {
    key: 'interlock',
    label: 'Interlocking Maintenance',
    question: 'How much is interlocking loc maintenance?',
    href: '/interlocking-loc-maintenance',
    match: /interlock/i,
  },
  {
    key: 'starter',
    label: 'Starter Locs',
    question: 'How much do starter locs cost?',
    href: '/starter-locs',
    match: /starter loc|start locs|comb coils/i,
  },
  {
    key: 'instant',
    label: 'Instant Locs',
    question: 'How much are instant locs?',
    href: '/instant-locs',
    match: /instant loc|crochet/i,
  },
  {
    key: 'retie',
    label: 'Microloc Retie',
    question: 'How much is a microloc retie?',
    href: '/micro-locs',
    match: /retie/i,
  },
  {
    key: 'microlocs',
    label: 'Microlocs & Microloc Extensions',
    question: 'How much do microlocs cost?',
    href: '/micro-locs',
    match: /micro ?locs?/i,
    exclude: /retie/i,
  },
  {
    key: 'comb-out',
    label: 'Loc Comb Out',
    question: 'How much is a loc comb out?',
    href: '/services/loc-comb-out/',
    match: /comb out/i,
  },
  {
    key: 'repair',
    label: 'Loc Repair, Reattachment & Extensions',
    question: 'How much is loc repair or reattachment?',
    href: '/loc-retwist-and-palm-roll',
    match: /repair|reattach|extensions/i,
    exclude: /micro|twist|retwist/i,
  },
  {
    key: 'twists',
    label: 'Two-Strand Twists',
    question: 'How much are two-strand twists?',
    href: '/two-strand-twists',
    match: /two[- ]strand|2[- ]strand|flat twist|mini twist/i,
    exclude: /loc|retwist/i,
  },
  {
    key: 'goddess',
    label: 'Goddess, Butterfly & Faux Locs',
    question: 'How much are goddess or faux locs?',
    href: '/goddess-locs',
    match: /goddess|butterfly|faux loc|soft loc|nu locs|invisible loc/i,
  },
  {
    key: 'silk',
    label: 'Silk Press',
    question: 'How much is a silk press?',
    href: '/silk-press',
    match: /silk press|thermal/i,
  },
  {
    key: 'braids',
    label: 'Braids & Cornrows',
    question: 'How much are braids?',
    href: '/hair-styles',
    match:
      /braid|cornrow|straight ?back|feed[- ]in|plait|lemonade|tribal|zig zag/i,
    exclude: /loc|retwist/i,
  },
];

const haystack = (s: BookableService) => `${s.name} ${s.category}`;

export function priceGroups(services: BookableService[]): PriceGroup[] {
  const used = new Set<string>();
  const groups: PriceGroup[] = [];
  for (const def of DEFS) {
    const matched = services.filter(
      (s) =>
        !used.has(s.id) &&
        def.match.test(haystack(s)) &&
        !(def.exclude && def.exclude.test(s.name)),
    );
    if (!matched.length) continue;
    matched.forEach((s) => used.add(s.id));
    const amounts = matched
      .map((s) => s.amount)
      .filter((a): a is number => typeof a === 'number' && a > 0);
    groups.push({
      key: def.key,
      label: def.label,
      question: def.question,
      href: def.href,
      services: [...matched].sort(
        (a, b) => (a.amount ?? 1e9) - (b.amount ?? 1e9),
      ),
      from: amounts.length ? Math.min(...amounts) : null,
      to: amounts.length ? Math.max(...amounts) : null,
    });
  }
  return groups;
}

export const money = (n: number | null) =>
  n === null ? '' : `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

export const rangeLabel = (g: Pick<PriceGroup, 'from' | 'to'>) =>
  g.from === null
    ? 'Priced at consultation'
    : g.to && g.to !== g.from
      ? `${money(g.from)} – ${money(g.to)}`
      : `From ${money(g.from)}`;

/** FAQ entries answering "how much is ___" with live numbers. */
export function priceFaqs(groups: PriceGroup[]): { q: string; a: string }[] {
  return groups
    .filter((g) => g.from !== null)
    .map((g) => ({
      q: g.question,
      a:
        `${g.label} services at Jae Stylez in Stafford, TX ${
          g.to && g.to !== g.from
            ? `range from ${money(g.from)} to ${money(g.to)}`
            : `start at ${money(g.from)}`
        }, depending on length, density and style. ` +
        'A non-refundable deposit reserves your time and is applied to the total. Your final price is confirmed before the service starts.',
    }));
}

/** Which price group a landing page should show. */
export const LANDING_PRICE_GROUP: Record<string, string[]> = {
  'mens-locs': ['mens'],
  'loc-retwist-and-palm-roll': ['retwist'],
  'interlocking-loc-maintenance': ['interlock'],
  'starter-locs': ['starter'],
  'instant-locs': ['instant'],
  'micro-locs': ['microlocs', 'retie'],
  'two-strand-twists': ['twists'],
  'goddess-locs': ['goddess'],
  'silk-press': ['silk'],
};
