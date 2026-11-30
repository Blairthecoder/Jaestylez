'use client';

import { useEffect, useState } from 'react';
import { site } from '@/app/site-data';

/** Fixed Call / Book bar on phones. Appears after the first scroll so it never covers the hero. */
export function MobileBookBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div
      className={`qt-mobile-book${show ? ' is-visible' : ''}`}
      aria-hidden={!show}
    >
      <a
        href={site.phoneHref}
        className="qt-mobile-book__call"
        tabIndex={show ? 0 : -1}
      >
        <i className="fas fa-phone-alt"></i> Call
      </a>
      <a
        href={site.bookHref}
        className="qt-mobile-book__book"
        tabIndex={show ? 0 : -1}
      >
        Book an appointment <i className="far fa-long-arrow-right"></i>
      </a>
    </div>
  );
}
