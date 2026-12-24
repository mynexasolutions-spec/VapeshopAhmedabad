import Link from 'next/link';
import ProductCard from '../ProductCard';
import Hero3DVisual from '../Hero3DVisual';
import { products } from '../../data/products';
import { SITE, SEO_INDEXABLE, OG_IMAGE, abs, canonical, shareImages, waLink, toJsonLd } from '../../data/site';
import { PinIcon } from '../Icons';

export const metadata = {
  title: { absolute: 'Vape Flavours in Ahmedabad | Fruity, Ice, Dessert & Dual-Flavour Vapes' },
  description: 'Browse disposable vape flavours available in Ahmedabad (Gujarat) by profile — fruity, ice & menthol, dessert and dual-flavour devices from Elf Bar, AAOK and IGET.',
  alternates: canonical('/flavours'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SITE.name,
    title: 'Vape Flavours in Ahmedabad | Fruity, Ice, Dessert & Dual-Flavour Vapes',
    description: 'Browse vape flavours by profile — fruity, ice & menthol, dessert and dual-flavour devices, delivered across Ahmedabad.',
    url: abs('/flavours'),
    images: shareImages([OG_IMAGE]),
  },
};

const bySlug = (slug) => products.find((p) => p.slug === slug);

const FLAVOUR_GROUPS = [
  {
    key: 'fruity',
    title: 'Fruity Flavours',
    blurb: 'Straightforward, sweet fruit profiles — the most popular category across Ahmedabad.',
    slugs: [
      'elf-bar-ep8000-double-mango-vape-shop-ahmedabad',
      'elf-bar-ep8000-peach-berry-vape-shop-ahmedabad',
      'elf-bar-ep8000-kiwi-passion-fruit-guava-vape-shop-ahmedabad',
      'elf-bar-raya-d3-pro-grape-bubblegum-vape-shop-ahmedabad',
      'aaok-abac-80000-watermelon-bubble-gum-vape-shop-ahmedabad',
    ],
  },
  {
    key: 'ice',
    title: 'Ice & Menthol Flavours',
    blurb: 'Cooling, refreshing flavours — pure menthol or fruit blended with an icy finish.',
    slugs: [
      'elf-bar-te6000-cool-mint-vape-shop-ahmedabad',
      'elf-bar-ice-king-pro-watermelon-ice-vape-shop-ahmedabad',
      'elf-bar-ice-king-pro-grape-ice-vape-shop-ahmedabad',
      'elf-bar-raya-d3-pro-miami-mint-vape-shop-ahmedabad',
      'aaok-90000-blue-razz-ice-vape-shop-ahmedabad',
      'aaok-15000-cool-mint-vape-shop-ahmedabad',
    ],
  },
  {
    key: 'dessert',
    title: 'Dessert & Unconventional Flavours',
    blurb: 'Richer, smoother profiles for vapers who want something other than fruit or menthol.',
    slugs: [
      'aaok-90000-cheese-cake-vape-shop-ahmedabad',
      'elf-bar-te6000-vanilla-custard-vape-shop-ahmedabad',
      'elf-bar-te6000-durian-king-vape-shop-ahmedabad',
      'elf-bar-raya-d1-cola-vape-shop-ahmedabad',
    ],
  },
  {
    key: 'dual',
    title: 'Dual-Flavour Devices',
    blurb: 'Two flavours in one rechargeable device, switchable on demand.',
    slugs: ['iget-move-b50000-grape-ice-and-blackcurrant-vape-shop-ahmedabad'],
  },
];

export default function FlavoursPage() {
  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Vape flavours available in Ahmedabad',
    itemListElement: FLAVOUR_GROUPS.flatMap((g) => g.slugs)
      .map(bySlug)
      .filter(Boolean)
      .map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: abs(`/product/${p.slug}`) })),
  };

  return (
    <main className="ab-page loc-page">
      {SEO_INDEXABLE && SITE.url && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(itemListLd) }} />}

      <section className="ab-hero loc-hero">
        <div className="ab-hero-glow" aria-hidden="true"></div>
        <div className="ab-container ab-hero-grid">
          <div className="ab-hero-text">
            <nav className="pd-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span className="current">Flavours</span>
            </nav>
            <span className="ab-pill"><PinIcon />Ahmedabad &amp; Gujarat</span>
            <h1 className="ab-title">
              Vape Flavours <span>in Ahmedabad</span>
            </h1>
            <p className="ab-lead">
              Every flavour we deliver across Ahmedabad, grouped by profile — fruity, ice &amp; menthol, dessert and
              dual-flavour devices. Not sure what to pick? Our{' '}
              <Link href="/blog/best-vape-flavours-ahmedabad-2026">flavour guide on the blog</Link> breaks it down further.
            </p>
            <div className="ab-btn-row">
              <a href={waLink('Hi, I want help choosing a vape flavour.')} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">
                Ask on WhatsApp
              </a>
              <Link href="/shop" className="ab-btn ab-btn-primary">Shop All Vapes</Link>
            </div>
          </div>
          <Hero3DVisual
            src="/assets/flavours-hero.png"
            alt="OXBAR TR+ Fusion berry grape ice vape flavour showcase"
            width={1242}
            height={1266}
            sizes="(max-width: 900px) 85vw, 430px"
            className="flavours-hero-visual"
          />
        </div>
      </section>

      {FLAVOUR_GROUPS.map((group) => {
        const items = group.slugs.map(bySlug).filter(Boolean);
        if (!items.length) return null;
        return (
          <section key={group.key} className="ab-container ab-section">
            <div className="ab-section-head">
              <span className="ab-kicker">Flavour Profile</span>
              <h2 className="ab-h2">{group.title}</h2>
              <p className="flavour-group-blurb">{group.blurb}</p>
            </div>
            <div className="shop-product-grid loc-grid">
              {items.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        );
      })}

      <section className="ab-container ab-section">
        <div className="pd-panel loc-panel">
          <h2>Can&apos;t Decide on a Flavour?</h2>
          <p>
            Flavour availability rotates, especially on assorted packs like the ELF BAR FS18000 and AAOK
            60000/80000 ranges. Message us on WhatsApp with the profile you like (fruity, icy, dessert) and your
            budget, and we will recommend a specific product and confirm stock before you order.
          </p>
          <p>
            Want more detail first? Read our <Link href="/blog/fruity-menthol-dessert-vape-flavour-guide">flavour
            profile guide</Link> or the <Link href="/blog/best-vape-flavours-ahmedabad-2026">best flavours in
            Ahmedabad (2026)</Link> post on the blog.
          </p>
        </div>
      </section>

      <section className="ab-container ab-cta-wrap">
        <div className="ab-cta">
          <h2>Order Your Flavour</h2>
          <p>Pick a flavour above and tap &quot;Buy on WhatsApp&quot;, or message us directly to confirm stock and delivery.</p>
          <div className="ab-btn-row ab-btn-row-center">
            <a href={waLink('Hi, I want to order a vape flavour.')} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">
              Order on WhatsApp
            </a>
            <Link href="/vape-shop" className="ab-btn ab-btn-primary">Check Delivery Areas</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
