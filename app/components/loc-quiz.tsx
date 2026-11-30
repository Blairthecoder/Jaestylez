'use client';

import { useState } from 'react';
import { track } from '@/app/components/analytics';

type Answer = Record<string, string>;

type Question = {
  id: string;
  text: string;
  options: { value: string; label: string }[];
  when?: (a: Answer) => boolean;
};

const QUESTIONS: Question[] = [
  {
    id: 'stage',
    text: 'Where are you right now?',
    options: [
      { value: 'none', label: 'I do not have locs yet and want to start' },
      { value: 'have', label: 'I have locs and need maintenance' },
      {
        value: 'style',
        label: 'I want a protective style, not permanent locs',
      },
    ],
  },
  {
    id: 'goal',
    text: 'What matters most?',
    when: (a) => a.stage === 'none',
    options: [
      { value: 'today', label: 'Full-looking locs the same day' },
      { value: 'grow', label: 'Growing into my locs the traditional way' },
      { value: 'small', label: 'Very small locs with lots of styling options' },
    ],
  },
  {
    id: 'type',
    text: 'What kind of locs do you have?',
    when: (a) => a.stage === 'have',
    options: [
      { value: 'regular', label: 'Traditional or instant locs' },
      { value: 'micro', label: 'Microlocs or sisterlocks-size locs' },
    ],
  },
  {
    id: 'length',
    text: 'How long is your hair (stretched)?',
    when: (a) => a.stage === 'none',
    options: [
      { value: 'short', label: 'Under 3 inches' },
      { value: 'medium', label: '3 to 6 inches' },
      { value: 'long', label: 'Longer than 6 inches' },
    ],
  },
  {
    id: 'hairAdded',
    text: 'Do you want hair added for length?',
    when: (a) => a.stage === 'style',
    options: [
      { value: 'yes', label: 'Yes, I want length and a boho look' },
      { value: 'no', label: 'No, just my natural hair' },
    ],
  },
  {
    id: 'life',
    text: 'Which sounds most like you?',
    when: (a) => a.stage !== 'style',
    options: [
      { value: 'monthly', label: 'I can come in about once a month' },
      { value: 'active', label: 'I work out, swim or sweat a lot' },
      { value: 'rare', label: 'I can only come in every 2 to 3 months' },
    ],
  },
];

type Result = {
  title: string;
  why: string;
  href: string;
  book: string;
  also?: { label: string; href: string };
};

function recommend(a: Answer): Result {
  const longHolding = a.life === 'active' || a.life === 'rare';
  if (a.stage === 'style') {
    return a.hairAdded === 'yes'
      ? {
          title: 'Goddess or butterfly locs',
          why: 'You get length and movement for 4 to 8 weeks without committing to permanent locs, installed with low tension at the root.',
          href: '/goddess-locs',
          book: '/goddess-locs#prices',
          also: {
            label: 'Two-strand twists with hair added',
            href: '/two-strand-twists',
          },
        }
      : {
          title: 'Two-strand twists',
          why: 'A natural-hair protective style that lasts 1 to 4 weeks depending on the base, and works as a twist-out after.',
          href: '/two-strand-twists',
          book: '/two-strand-twists#prices',
          also: { label: 'Silk press', href: '/silk-press' },
        };
  }
  if (a.stage === 'have') {
    if (a.type === 'micro')
      return {
        title: 'Microloc retie',
        why: 'Retie pricing goes by weeks since your last visit, so booking every 6 to 8 weeks keeps it simple and keeps the cost down.',
        href: '/micro-locs',
        book: '/services?category=Micro%20Locs#book',
        also: { label: 'Plan your retie dates', href: '/retwist-calculator' },
      };
    return longHolding
      ? {
          title: 'Interlocking maintenance',
          why: 'Interlocking holds 6 to 10 weeks through washing, sweat and swimming, so it fits an active routine or longer gaps between visits.',
          href: '/interlocking-loc-maintenance',
          book: '/interlocking-loc-maintenance#prices',
          also: {
            label: 'Palm roll vs interlocking',
            href: '/blog/palm-roll-vs-interlocking-loc-maintenance/',
          },
        }
      : {
          title: 'Loc retwist and palm roll',
          why: 'Palm rolling is the gentlest maintenance and easy to change later. Plan on a retwist every 4 to 6 weeks.',
          href: '/loc-retwist-and-palm-roll',
          book: '/services?category=Loc%20Maintenance#book',
          also: {
            label: 'Plan your retwist dates',
            href: '/retwist-calculator',
          },
        };
  }
  if (a.goal === 'small')
    return {
      title: 'Microlocs',
      why: 'Microlocs give the most styling options and look full sooner. The install is longer, and retie visits run every 6 to 8 weeks.',
      href: '/micro-locs',
      book: '/micro-locs#prices',
      also: {
        label: 'Book a consultation first',
        href: '/services/in-salon-consultation/',
      },
    };
  if (a.goal === 'today' && a.length !== 'short')
    return {
      title: 'Instant locs',
      why: 'Your locs look mature on day one. First maintenance is 6 to 10 weeks after install, then every 8 to 10 weeks.',
      href: '/instant-locs',
      book: '/instant-locs#prices',
      also: { label: 'Starter locs instead', href: '/starter-locs' },
    };
  return {
    title: longHolding
      ? 'Starter locs, maintained with interlocking'
      : 'Starter locs (comb coils or two-strand)',
    why:
      (a.goal === 'today'
        ? 'Instant locs need more length than you have right now, so starter locs are the way in. '
        : '') +
      (longHolding
        ? 'Interlocking holds 6 to 10 weeks and survives washing and workouts.'
        : 'Plan your first retwist 4 to 6 weeks after install and skip washing for the first two weeks.'),
    href: '/starter-locs',
    book: '/starter-locs#prices',
    also: {
      label: 'How to choose your starter loc size',
      href: '/blog/how-to-choose-starter-loc-size/',
    },
  };
}

export function LocQuiz() {
  const [answers, setAnswers] = useState<Answer>({});
  const visible = QUESTIONS.filter((q) => !q.when || q.when(answers));
  const done = visible.every((q) => answers[q.id]);
  const result = done ? recommend(answers) : null;

  function choose(id: string, value: string) {
    const next = { ...answers, [id]: value };
    // Changing the first answer resets the branch-specific ones.
    if (id === 'stage')
      for (const key of Object.keys(next))
        if (key !== 'stage') delete next[key];
    setAnswers(next);
    const nextVisible = QUESTIONS.filter((q) => !q.when || q.when(next));
    if (nextVisible.every((q) => next[q.id]))
      track('quiz_complete', { result: recommend(next).title });
  }

  return (
    <div className="qt-tool">
      {visible.map((q, i) => (
        <fieldset key={q.id}>
          <legend>
            {i + 1}. {q.text}
          </legend>
          <div className="qt-choices">
            {q.options.map((o) => (
              <label key={o.value} className="qt-choice">
                <input
                  type="radio"
                  name={q.id}
                  value={o.value}
                  checked={answers[q.id] === o.value}
                  onChange={() => choose(q.id, o.value)}
                />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <div className="qt-result" aria-live="polite">
        {result ? (
          <>
            <span className="landing-eyebrow">Your best fit</span>
            <h3 className="h4">{result.title}</h3>
            <p>{result.why}</p>
            <div className="landing-ctas">
              <a
                className="theme-btn"
                href={result.book}
                data-track="book_click"
              >
                see prices &amp; book{' '}
                <i className="far fa-long-arrow-right"></i>
              </a>
              <a className="theme-btn style-four" href={result.href}>
                learn more
              </a>
            </div>
            {result.also && (
              <p className="mt-15 mb-0">
                Also worth a look:{' '}
                <a href={result.also.href}>{result.also.label}</a>
              </p>
            )}
            <p className="mt-15 mb-0">
              <small>
                Still unsure? Book an{' '}
                <a href="/services/in-salon-consultation/">
                  in-salon consultation
                </a>{' '}
                and Jae will look at your hair in person.
              </small>
            </p>
          </>
        ) : (
          <p className="mb-0">
            Answer the questions above to see which service fits your hair and
            schedule.
          </p>
        )}
      </div>
    </div>
  );
}
