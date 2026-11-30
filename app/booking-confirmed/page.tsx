import type { Metadata } from 'next';
import { SiteShell } from '@/app/site-shell';
import { PageBanner } from '@/app/components/sections';
import { TrackOnMount } from '@/app/components/analytics';
import { RetwistCalculator } from '@/app/components/retwist-tools';
import { site } from '@/app/site-data';
import { ProductPairing } from '@/app/components/product-pairing';

export const metadata: Metadata = {
  title: 'Booking Received',
  robots: { index: false },
};

export default function Page() {
  return (
    <SiteShell header="three" footerClassName="mt-80">
      <TrackOnMount event="booking_confirmed" />
      <PageBanner
        title="Thank You"
        crumbs={[
          { label: 'Book Online', href: '/services#book' },
          { label: 'Booking Received' },
        ]}
      />
      <section className="py-130 rpt-90 rpb-60">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-7 col-lg-9 text-center">
              <div className="section-title mb-30">
                <h2 className="title">You are all set</h2>
              </div>
              <p>
                If you finished the checkout on Wix, your appointment is booked
                and a confirmation is on its way to the email you entered.
                Please read the prep notes in it before your visit.
              </p>
              <p>
                Did not get to the end of checkout? Nothing was reserved. You
                can <a href="/services#book">pick a time again</a> or call{' '}
                {site.name} at <a href={site.phoneHref}>{site.phone}</a>.
              </p>
              <p>
                {site.address}. Reschedule requests need at least 48 hours
                notice, and deposits are non-refundable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lighter-two pt-100 rpt-80 pb-100 rpb-80">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-10">
              <h2 className="mb-10 text-center">
                Stay on schedule after this visit
              </h2>
              <p className="text-center mb-35">
                Locs stay healthiest on a steady maintenance cycle. Set your
                appointment date below to see when your next visit is due, save
                it to your calendar, or ask Jae to remind you.
              </p>
              <RetwistCalculator />
              <ProductPairing
                title="Keep it fresh until your next visit"
                intro="The products Jae used in the chair today, made in Houston."
                className="mt-60"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="pt-100 rpt-80 pb-40">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-7 col-lg-9 text-center">
              <h2 className="mb-15">Been in the chair before?</h2>
              <p>
                A Google review is the biggest help to a small salon. It takes a
                minute and helps the next client find Jae.
              </p>
              <a
                className="theme-btn"
                href={site.reviewShortPath}
                data-track="review_click"
              >
                leave a google review{' '}
                <i className="far fa-long-arrow-right"></i>
              </a>
              <p className="mt-30">
                <a href="/">Back to home</a> ·{' '}
                <a href="/shop?category=The%20Lox%20Box">Shop loc care</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
