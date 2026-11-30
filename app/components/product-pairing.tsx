import type { products as ProductsNs } from '@wix/stores';
import { getProducts } from '@/app/lib/wix-products-server';
import { site, store } from '@/app/site-data';

type Product = ProductsNs.Product;

// Loc care products shown next to loc services and loc articles. Order = which to lead with; first match wins.
// Update after reviewing Wix Stores sales by product.
const LEAD_PRODUCTS = ['the-lox-box-package-deal', 'crown-control', 'the-growth-tonic', 'hair-whip-peppermint', 'lavender-rose-water'];

const resize = (url: string, w: number, h: number) => url.replace(/\/v1\/fit\/[^/]+\//, `/v1/fill/w_${w},h_${h},al_c,q_85/`);

const priceOf = (p: Product) => p.price?.formatted?.discountedPrice ?? p.price?.formatted?.price ?? '';

async function pick(limit: number, exclude?: string, slugs = LEAD_PRODUCTS): Promise<Product[]> {
  let all: Product[] = [];
  try {
    all = await getProducts();
  } catch {
    return [];
  }
  const inStock = all.filter((p) => p.stock?.inStock !== false && p.slug !== exclude);
  const ordered = [
    ...slugs.map((s) => inStock.find((p) => p.slug === s)).filter((p): p is Product => !!p),
    ...inStock.filter((p) => !slugs.includes(p.slug ?? '')),
  ];
  return ordered.slice(0, limit);
}

/** "Pair with your retwist" product cards. Server-rendered; renders nothing if the store is empty. */
export async function ProductPairing({
  title = 'Keep your retwist fresh between visits',
  intro = 'The loc care products Jae uses in the chair, made in Houston.',
  limit = 3,
  className = 'mt-50 mb-45',
  compact = false,
  exclude,
}: {
  title?: string;
  intro?: string;
  limit?: number;
  className?: string;
  compact?: boolean;
  /** Product slug to leave out (the product page being viewed). */
  exclude?: string;
}) {
  const products = await pick(limit, exclude);
  if (!products.length) return null;
  return (
    <div className={`qt-pairing ${className}`}>
      <h2 className={compact ? 'h4 mb-10' : 'mb-10'}>{title}</h2>
      <p className="mb-25">
        {intro}
        {store.localPickup ? ' Order online and pick it up at your next appointment.' : ''}
      </p>
      <div className="qt-pairing__grid">
        {products.map((p) => {
          const img = p.media?.mainMedia?.image?.url;
          return (
            <a key={p._id} className="qt-pairing__item" href={`/shop/${p.slug}/`} data-track="product_click">
              {img && <img src={resize(img, 360, 360)} alt={p.name ?? 'Product'} loading="lazy" decoding="async" width={180} height={180} />}
              <span className="qt-pairing__name">{p.name}</span>
              {priceOf(p) && <span className="qt-pairing__price">{priceOf(p)}</span>}
            </a>
          );
        })}
      </div>
      <p className="mt-20 mb-0">
        <a href="/shop?category=The%20Lox%20Box">Shop all of The Lox Box</a>
        {store.kitSlug ? (
          <>
            {' '}
            · <a href={`/shop/${store.kitSlug}/`}>Get the {store.kitName}</a>
          </>
        ) : null}
        {' '}· Questions? Ask {site.ownerNickname} at your appointment.
      </p>
    </div>
  );
}
