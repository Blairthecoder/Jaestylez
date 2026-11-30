import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServicePage } from '@/app/components/service-page';
import { serviceCopy } from '@/app/content/service-copy';
import { pageMeta } from '@/app/lib/seo';
import { getService, getServices } from '@/app/lib/wix-server';

type Params = { slug: string };

// Search-led titles for services with their own query demand in Search Console.
const TITLE_OVERRIDES: Record<string, string> = {
  'loc-comb-out': 'Loc Comb Out Service in Houston | Price & Time | Jae Stylez',
};

// One static page per bookable service, generated from the live Wix Bookings list at build time.
export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> | Params }): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return {};
  const copy = serviceCopy(service);
  return pageMeta({
    title: TITLE_OVERRIDES[service.slug] ?? `${service.name} in Stafford, TX | Jae Stylez`,
    description: copy.description,
    path: `/services/${service.slug}`,
  });
}

export default async function Page({ params }: { params: Promise<Params> | Params }) {
  const { slug } = await params;
  const [service, all] = await Promise.all([getService(slug), getServices()]);
  if (!service) notFound();
  return <ServicePage service={service} all={all} />;
}
