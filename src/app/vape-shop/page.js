import Link from 'next/link';
import Image from 'next/image';
import { locations, LOCATION_GROUPS } from '../../data/locations';
import { SITE, SEO_INDEXABLE, OG_IMAGE, abs, canonical, shareImages, waLink, toJsonLd } from '../../data/site';
import { PinIcon } from '../Icons';

export const metadata = {
  title: { absolute: 'Vape Shop Near Me in Ahmedabad | All Vape Delivery Areas' },
  description:
    'Vape delivery across Ahmedabad (Gujarat): SG Highway, Bodakdev, Sindhu Bhavan Road, Prahlad Nagar, Satellite, Vastrapur, Navrangpura, CG Road, Bopal, Maninagar, Gandhinagar and more.',
  alternates: canonical('/vape-shop'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SITE.name,
    title: 'Vape Shop Near Me in Ahmedabad | All Vape Delivery Areas',
    description: 'Vape delivery across Ahmedabad (Gujarat): SG Highway, Bodakdev, Sindhu Bhavan Road, Prahlad Nagar, Satellite, Navrangpura, CG Road and every area.',
    url: abs('/vape-shop'),
    images: shareImages([OG_IMAGE]),
  },
};

export default function AreasPage() {
  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${SITE.name} delivery areas`,
    itemListElement: locations.map((l, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `Vape Shop ${l.name}, Ahmedabad`,
      url: abs(`/vape-shop/${l.slug}`),
    })),
  };

  return (
    <main className="ab-page loc-page">
      {SEO_INDEXABLE && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(itemListLd) }} />}

      <section className="ab-hero loc-hero">
        <div className="ab-hero-glow" aria-hidden="true"></div>
        <div className="ab-container ab-hero-grid">
          <div className="ab-hero-text">
            <nav className="pd-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span className="current">Delivery Areas</span>
            </nav>
            <span className="ab-pill"><PinIcon />SG Highway, Bodakdev, Ahmedabad</span>
            <h1 className="ab-title">
              Vape Delivery Across <span>Ahmedabad</span>
            </h1>
            <p className="ab-lead">
              From SG Highway and Bodakdev to Prahlad Nagar, Satellite, CG Road and Bopal, we deliver 100% authentic
              disposable vapes, pods and vape kits to every corner of Ahmedabad (Gujarat). Pick your area below.
            </p>
            <div className="ab-btn-row">
              <a href={waLink('Hi, I want to order a vape in Ahmedabad.')} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">
                Order on WhatsApp
              </a>
              <Link href="/shop" className="ab-btn ab-btn-primary">Shop All Vapes</Link>
            </div>
          </div>
          <div className="ab-hero-visual delivery-hero-visual">
            <Image
              src="/assets/delivery-hero.jpg"
              alt="Silver pod vape devices delivered across Ahmedabad"
              width={1254}
              height={1254}
              sizes="(max-width: 900px) 85vw, 420px"
              priority
            />
          </div>
        </div>
      </section>

      {LOCATION_GROUPS.map((group) => (
        <section key={group} className="ab-container ab-section loc-group">
          <div className="ab-section-head">
            <span className="ab-kicker">Ahmedabad</span>
            <h2 className="ab-h2">{group}</h2>
          </div>
          <ul className="loc-area-cards">
            {locations
              .filter((l) => l.group === group)
              .map((l) => (
                <li key={l.slug}>
                  <Link href={`/vape-shop/${l.slug}`}>
                    <strong>Vape Shop {l.name}</strong>
                    <span>{l.landmarks.slice(0, 3).join(' · ')}</span>
                    <em>{l.pincode}</em>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}

      <section className="ab-container ab-cta-wrap">
        <div className="ab-cta">
          <h2>Don&apos;t See Your Area?</h2>
          <p>We deliver across Ahmedabad. Send your location on WhatsApp and we will confirm delivery.</p>
          <div className="ab-btn-row ab-btn-row-center">
            <a href={waLink('Hi, do you deliver to my area in Ahmedabad?')} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
