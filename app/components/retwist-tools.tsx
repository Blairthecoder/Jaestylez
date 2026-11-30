'use client';

import { useMemo, useState } from 'react';
import { NetlifyForm } from '@/app/components/forms';
import { track } from '@/app/components/analytics';
import {
  addDays,
  downloadIcs,
  formatDay,
  googleCalendarUrl,
  type Reminder,
} from '@/app/lib/calendar';
import { getMethod, locMethods } from '@/app/content/loc-methods';
import { site } from '@/app/site-data';

const todayIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const parseIso = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return y && m && d ? new Date(y, m - 1, d) : new Date();
};

function scheduleFor(
  methodKey: string,
  lastIso: string,
  isNew: boolean,
  count = 6,
) {
  const method = getMethod(methodKey);
  const start = parseIso(lastIso);
  const [early, late] = isNew ? method.firstVisit : method.weeks;
  const first = {
    from: addDays(start, early * 7),
    to: addDays(start, late * 7),
  };
  const rows = [first];
  // Assume each visit happens when its window opens; the next window runs from there.
  for (let i = 1; i < count; i++) {
    const visit = rows[i - 1].from;
    rows.push({
      from: addDays(visit, method.weeks[0] * 7),
      to: addDays(visit, method.weeks[1] * 7),
    });
  }
  return { method, rows };
}

/** Reminder signup. Submissions land in Netlify Forms ("loc-reminder"); hook to Wix Automations / email from there. */
export function ReminderSignup({
  method,
  nextDate,
  source,
}: {
  method: string;
  nextDate?: string;
  source: string;
}) {
  return (
    <NetlifyForm
      formName="loc-reminder"
      className="mt-20"
      successMessage="You are on the list. Jae Stylez will remind you a few days before your next maintenance window."
    >
      <input type="hidden" name="method" value={method} />
      <input type="hidden" name="next-date" value={nextDate ?? ''} />
      <input type="hidden" name="source" value={source} />
      <div className="row">
        <div className="col-sm-6">
          <div className="form-group">
            <label htmlFor={`rem-name-${source}`}>First name</label>
            <input
              id={`rem-name-${source}`}
              className="form-control"
              name="name"
              autoComplete="given-name"
              required
            />
          </div>
        </div>
        <div className="col-sm-6">
          <div className="form-group">
            <label htmlFor={`rem-phone-${source}`}>
              Mobile (for a text reminder)
            </label>
            <input
              id={`rem-phone-${source}`}
              className="form-control"
              name="phone"
              type="tel"
              autoComplete="tel"
            />
          </div>
        </div>
        <div className="col-12">
          <div className="form-group">
            <label htmlFor={`rem-email-${source}`}>Email</label>
            <input
              id={`rem-email-${source}`}
              className="form-control"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </div>
        </div>
      </div>
      <button
        className="theme-btn"
        type="submit"
        onClick={() => track('reminder_signup', { method, source })}
      >
        remind me <i className="far fa-long-arrow-right"></i>
      </button>
      <p className="mt-10 mb-0">
        <small>
          One reminder per maintenance window. Reply STOP or unsubscribe any
          time.
        </small>
      </p>
    </NetlifyForm>
  );
}

export function RetwistCalculator({
  initialMethod = 'palm-roll',
}: {
  initialMethod?: string;
}) {
  const [methodKey, setMethodKey] = useState(initialMethod);
  const [last, setLast] = useState(todayIso);
  const [isNew, setIsNew] = useState(false);
  const { method, rows } = useMemo(
    () => scheduleFor(methodKey, last, isNew),
    [methodKey, last, isNew],
  );

  const reminders: Reminder[] = rows.map((r) => ({
    date: r.from,
    title: `Loc maintenance window opens (${method.label})`,
    details: `Your ${method.label.toLowerCase()} is due between ${formatDay(r.from)} and ${formatDay(r.to)}. Book at https://iamjaestylez.com${site.bookHref} or call ${site.phone}.`,
  }));

  return (
    <div className="qt-tool">
      <fieldset>
        <legend>1. How are your locs maintained?</legend>
        <div className="qt-choices">
          {locMethods.map((m) => (
            <label key={m.key} className="qt-choice">
              <input
                type="radio"
                name="method"
                value={m.key}
                checked={methodKey === m.key}
                onChange={() => setMethodKey(m.key)}
              />
              <span>
                {m.label}
                <br />
                <small>
                  every {m.weeks[0]}–{m.weeks[1]} weeks
                </small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>2. When was your last appointment?</legend>
        <div className="row">
          <div className="col-sm-6">
            <label htmlFor="last-visit" className="sr-only">
              Last appointment date
            </label>
            <input
              id="last-visit"
              type="date"
              className="form-control"
              value={last}
              max={todayIso()}
              onChange={(e) => setLast(e.target.value || todayIso())}
            />
          </div>
          <div className="col-sm-6">
            <label className="qt-choice mt-10 mt-sm-0">
              <input
                type="checkbox"
                checked={isNew}
                onChange={(e) => setIsNew(e.target.checked)}
              />
              <span>That was my install (new locs)</span>
            </label>
          </div>
        </div>
      </fieldset>

      <div className="qt-result" aria-live="polite">
        <h3 className="h4">
          Next maintenance: {formatDay(rows[0].from)} – {formatDay(rows[0].to)}
        </h3>
        <p className="mb-0">{method.note}</p>
        <ul className="qt-schedule">
          {rows.map((r, i) => (
            <li key={r.from.toISOString()}>
              <span>
                {i === 0
                  ? isNew
                    ? 'First maintenance'
                    : 'Next visit'
                  : `Visit ${i + 1}`}
              </span>
              <strong>
                {formatDay(r.from)} – {formatDay(r.to)}
              </strong>
            </li>
          ))}
        </ul>
        <div className="landing-ctas">
          <a
            className="theme-btn"
            href={method.bookHref}
            data-track="book_click"
          >
            book my next visit <i className="far fa-long-arrow-right"></i>
          </a>
          <button
            type="button"
            className="theme-btn style-four"
            onClick={() => {
              downloadIcs(reminders);
              track('calendar_add', { method: method.key, type: 'ics' });
            }}
          >
            add all to calendar
          </button>
          <a
            className="theme-btn style-four"
            href={googleCalendarUrl(reminders[0])}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track('calendar_add', { method: method.key, type: 'google' })
            }
          >
            google calendar
          </a>
        </div>
        <h4 className="h5 mt-30 mb-0">Or get a reminder from Jae</h4>
        <ReminderSignup
          method={method.label}
          nextDate={rows[0].from.toISOString().slice(0, 10)}
          source="calculator"
        />
      </div>
    </div>
  );
}
