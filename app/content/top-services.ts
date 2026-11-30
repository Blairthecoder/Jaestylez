// Jae's most-booked services (Wix Bookings orders report, Nov 2026), in order. Matched by name against the live
// Wix menu at build time, so renamed or hidden services just drop out. Update this list from the Wix report quarterly.

import type { BookableService } from '@/app/lib/service-model';

export const TOP_SERVICES: { match: RegExp; blurb: string }[] = [
  { match: /^retwist only/i, blurb: 'Shampoo, retwist and dry. The most-booked service.' },
  { match: /^retwist \+ two strands?/i, blurb: 'Retwist finished with two-strand twists.' },
  { match: /man bund simple half shaved/i, blurb: "Men's loc bun with a half-shaved finish." },
  { match: /micro loc retie/i, blurb: 'Microloc retie, priced by weeks since your last visit.' },
  { match: /crochet roots only/i, blurb: 'Instant loc root maintenance with a crochet tool.' },
  { match: /flat twist up ?do/i, blurb: 'Flat twist updo on natural hair, no hair added.' },
  { match: /in-salon consultation/i, blurb: 'Not sure what to book? Start here.' },
  { match: /loc knot bob/i, blurb: 'Retwist styled into a two-strand knot bob.' },
];

/** The top services that exist in the current Wix menu, in booking-volume order. */
export function topServices(services: BookableService[], limit = 6) {
  const out: { service: BookableService; blurb: string }[] = [];
  for (const t of TOP_SERVICES) {
    // For "micro loc retie" pick the most common interval option if several exist.
    const matches = services.filter((s) => t.match.test(s.name));
    const service = matches.find((s) => /9|10/.test(s.name)) ?? matches[0];
    if (service && !out.some((o) => o.service.id === service.id)) out.push({ service, blurb: t.blurb });
    if (out.length >= limit) break;
  }
  return out;
}

/** Retwist + style options to upsell from a plain retwist (cheapest first). */
export function retwistStyleOptions(services: BookableService[]) {
  return services
    .filter((s) => /retwist|loc knot bob/i.test(s.name) && !/^retwist only/i.test(s.name))
    .filter((s) => !/repair|detox|partial|fake out|color|interlock/i.test(s.name))
    .sort((a, b) => (a.amount ?? 1e9) - (b.amount ?? 1e9));
}

export const retwistOnly = (services: BookableService[]) => services.find((s) => /^retwist only/i.test(s.name));
