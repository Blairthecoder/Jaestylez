import { topServices } from '@/app/content/top-services';
import type { BookableService } from '@/app/lib/service-model';

/** "Most booked" cards with a direct booking link for each service. Server-rendered from the live Wix menu. */
export function MostBooked({
  services,
  title = 'Most booked services',
  intro = 'What clients book most, with live prices. Pick one to see open times.',
  limit = 6,
  className = 'pt-100 rpt-80 pb-70 rpb-50',
}: {
  services: BookableService[];
  title?: string;
  intro?: string;
  limit?: number;
  className?: string;
}) {
  const top = topServices(services, limit);
  if (!top.length) return null;
  return (
    <section className={`qt-most-booked ${className}`} id="most-booked">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-7 col-lg-9">
            <div className="section-title text-center mb-45">
              <h2 className="title">{title}</h2>
              <p>{intro}</p>
            </div>
          </div>
        </div>
        <div className="row">
          {top.map(({ service, blurb }, i) => (
            <div key={service.id} className="col-lg-4 col-md-6 mb-30">
              <div className="qt-top-card">
                {i === 0 && <span className="qt-badge">#1 most booked</span>}
                <h3 className="h5 mb-10">
                  <a href={`/services/${service.slug}/`}>{service.name}</a>
                </h3>
                <p className="mb-15">{blurb}</p>
                <p className="qt-top-meta mb-20">
                  <strong>{service.price || 'See price'}</strong>
                  {service.duration ? ` · ${service.duration}` : ''}
                </p>
                <a className="theme-btn" href={service.bookingUrl} data-track="book_click">
                  book this <i className="far fa-long-arrow-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
