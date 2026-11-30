// Calendar reminders without a backend: a downloadable .ics file and a Google Calendar link.

import { site } from '@/app/site-data';

export type Reminder = { date: Date; title: string; details: string };

const ymd = (d: Date) =>
  `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;

const nextDay = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);

export function addDays(d: Date, days: number) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + days);
}

export const formatDay = (d: Date) =>
  d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

const esc = (text: string) =>
  text.replace(/[\\,;]/g, (c) => `\\${c}`).replace(/\n/g, '\\n');

/** All-day events, each with a 3-day-before alert, as one .ics file. */
export function icsFile(reminders: Reminder[]): string {
  const stamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d+Z$/, 'Z');
  const events = reminders.map((r, i) =>
    [
      'BEGIN:VEVENT',
      `UID:${ymd(r.date)}-${i}@iamjaestylez.com`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${ymd(r.date)}`,
      `DTEND;VALUE=DATE:${ymd(nextDay(r.date))}`,
      `SUMMARY:${esc(r.title)}`,
      `DESCRIPTION:${esc(r.details)}`,
      `LOCATION:${esc(site.address)}`,
      'BEGIN:VALARM',
      'TRIGGER:-P3D',
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc(r.title)}`,
      'END:VALARM',
      'END:VEVENT',
    ].join('\r\n'),
  );
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Jae Stylez//Loc Reminders//EN',
    'CALSCALE:GREGORIAN',
    ...events,
    'END:VCALENDAR',
  ].join('\r\n');
}

export function downloadIcs(
  reminders: Reminder[],
  filename = 'jae-stylez-loc-reminders.ics',
) {
  const blob = new Blob([icsFile(reminders)], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function googleCalendarUrl(r: Reminder) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: r.title,
    dates: `${ymd(r.date)}/${ymd(nextDay(r.date))}`,
    details: r.details,
    location: site.address,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
