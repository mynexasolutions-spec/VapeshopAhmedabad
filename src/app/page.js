import { Fragment } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from './ProductCard';
import { BoltIcon, CartIcon, CashIcon, DiamondIcon, GemIcon, PinIcon, RocketIcon, TruckIcon } from './Icons';
import { products } from '../data/products';
import { locations } from '../data/locations';
import { landings } from '../data/landings';
import { SITE, SEO_INDEXABLE, OG_IMAGE, abs, canonical, shareImages, toJsonLd } from '../data/site';

const HOME_TITLE = "Vape Shop Ahmedabad | 30-40 Min Delivery (COD)";
const HOME_DESCRIPTION = "Trusted vape shop near you in Ahmedabad (Amdavad), Gujarat. 100% original Elf Bar, AAOK, IGET, VOOPOO & TEREA at best prices. 30-40 min delivery, COD & UPI.";

export const metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: canonical('/'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SITE.name,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: abs('/'),
    images: shareImages([OG_IMAGE]),
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: shareImages([OG_IMAGE.url]),
  },
};

const HOME_FAQS = [
  {
    q: 'Where to buy vape in Ahmedabad?',
    a: 'You can buy original vapes in Ahmedabad from Vape Shop Ahmedabad. Browse the shop, tap "Buy on WhatsApp" and send your address. We deliver vapes, pods and vape kits to your home or office across Ahmedabad, with cash on delivery and UPI.',
  },
  {
    q: 'Is there a vape shop near me in Ahmedabad?',
    a: 'Yes. Vape Shop Ahmedabad delivers to every area of Ahmedabad (Amdavad), including SG Highway, Bodakdev, Prahlad Nagar, Satellite and CG Road. Message us on WhatsApp with your location and we confirm the delivery time, usually 30-40 minutes.',
  },
  {
    q: 'Do you offer online vape delivery in Ahmedabad?',
    a: 'Yes. Choose a product, tap "Buy on WhatsApp" and send your address. We confirm stock, price and delivery time, then deliver to your home, office or PG. Cash on delivery and UPI are available.',
  },
  {
    q: 'Which is the best vape shop in Ahmedabad?',
    a: 'Look for original products, clear prices, discreet delivery and quick answers on WhatsApp. We sell only genuine Elf Bar, AAOK, IGET, VOOPOO and Uwell products, and most devices carry an original QR code you can verify.',
  },
  {
    q: 'Do you deliver vapes to Gandhinagar, Vadodara or Surat?',
    a: 'We are based in Ahmedabad and also take orders from Gandhinagar, Vadodara, Surat and other parts of Gujarat on WhatsApp. Send your location and we confirm whether we can deliver and how long it will take.',
  },
  {
    q: 'Where can I buy IQOS TEREA in Ahmedabad?',
    a: 'We stock TEREA heated tobacco sticks for IQOS ILUMA devices. Message us on WhatsApp for the variants available today and get delivery across Ahmedabad.',
  },
];

const MARQUEE_TOP = [
  { text: 'DISPOSABLE VAPES', Icon: CartIcon },
  { text: 'VAPE KITS & PODS', Icon: GemIcon },
  { text: 'FAST SHIPPING', Icon: RocketIcon },
  { text: 'TRUSTED IN AHMEDABAD', Icon: PinIcon },
];

const MARQUEE_BOTTOM = [
  { text: '30-40 MIN DELIVERY', Icon: BoltIcon },
  { text: 'EXPRESS DELIVERY', Icon: TruckIcon },
  { text: 'CASH ON DELIVERY & UPI', Icon: CashIcon },
  { text: 'PREMIUM VAPES', Icon: GemIcon },
];

// Three copies of the list keep the scroll seamless (the CSS animation moves by one third).
const renderMarquee = (items) =>
  [0, 1, 2].map((copy) =>
    items.map(({ text, Icon }) => (
      <Fragment key={`${copy}-${text}`}>
        <span className="marquee-item">{text}<Icon /></span>
        <span className="marquee-item"><DiamondIcon size="0.7em" /></span>
      </Fragment>
    ))
  );

export default function Home() {
  const elfBarProducts = products.filter(p => p.category === 'ELF BAR VAPE');
  const aaokProducts = products.filter(p => p.category === 'AAOK VAPE');
  const igetProducts = products.filter(p => p.category === 'IGET VAPE');
  const kitProducts = products.filter(p => p.category === 'VAPE KITS');
  const tereaProducts = products.filter(p => p.category === 'TEREA');

  const renderGrid = (items) => (
    <div className="product-grid shop-product-grid">
      {items.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main>
      {SEO_INDEXABLE && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqLd) }} />}

      {/* Hero Section */}
      <section className="jp-hero">
        <h1 className="sr-only">Vape Shop Ahmedabad (Gujarat) – Online Vape Delivery.</h1>
        <video
          className="jp-hero-bg-video"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label="AVOVO, Elf Bar, VOOPOO and OXBAR vape showcase video"
        >
          <source src="/assets/hero-showcase.mp4" type="video/mp4" />
        </video>
      </section>

      {/* Dual Angled Marquee Section */}
      <div className="dual-marquee-wrapper">
        <div className="marquee-bar marquee-black">
          <div className="marquee-content marquee-content-right">
            {renderMarquee(MARQUEE_TOP)}
          </div>
        </div>

        <div className="marquee-bar marquee-blue">
          <div className="marquee-content marquee-content-left">
            {renderMarquee(MARQUEE_BOTTOM)}
          </div>
        </div>
      </div>

      {/* Product Category Section: ELF BAR */}
      <section className="category-section">
        <div className="container">
          <div className="section-header-wrap">
            <span className="section-badge-pill">PREMIUM DISPOSABLES</span>
            <h2 className="section-title">ELF BAR VAPE</h2>
          </div>
          {renderGrid(elfBarProducts)}
        </div>
      </section>

      {/* Top Collections Slider */}
      <section className="category-section collections-section">
        <div className="container">
          <div className="section-header-wrap">
            <span className="section-badge-pill">CATEGORIES</span>
            <h2 className="section-title">TOP COLLECTIONS</h2>
          </div>
          <div className="product-grid">
            <Link href="/shop?category=ELF+BAR+VAPE" className="collection-card">
              <Image src="/assets/products/elf-bar-ice-king-pro-watermelon-ice.webp" alt="Elf Bar Collection" width={600} height={600} sizes="(max-width: 768px) 50vw, 20vw" />
              <div className="collection-overlay">
                <h3>Elf Bar</h3>
              </div>
            </Link>
            <Link href="/shop?category=AAOK+VAPE" className="collection-card">
              <Image src="/assets/products/aaok-90000-blue-razz-ice.webp" alt="AAOK Collection" width={600} height={600} sizes="(max-width: 768px) 50vw, 20vw" />
              <div className="collection-overlay">
                <h3>AAOK</h3>
              </div>
            </Link>
            <Link href="/shop?category=IGET+VAPE" className="collection-card">
              <Image src="/assets/products/iget-move-b50000-grape-ice-and-blackcurrant.webp" alt="IGET Vape Collection" width={600} height={600} sizes="(max-width: 768px) 50vw, 20vw" />
              <div className="collection-overlay">
                <h3>IGET Vape</h3>
              </div>
            </Link>
            <Link href="/shop?category=VAPE+KITS" className="collection-card">
              <Image src="/assets/products/voopoo-drag-5-premium-vape-kit.webp" alt="Vape Kits Collection" width={600} height={600} sizes="(max-width: 768px) 50vw, 20vw" />
              <div className="collection-overlay">
                <h3>Vape Kits</h3>
              </div>
            </Link>
            <Link href="/shop?category=TEREA" className="collection-card">
              <Image src="/assets/products/terea-heated-tobacco-sticks.webp" alt="Terea Collection" width={600} height={600} sizes="(max-width: 768px) 50vw, 20vw" />
              <div className="collection-overlay">
                <h3>Terea</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* AAOK Section */}
      {aaokProducts.length > 0 && (
        <section className="category-section">
          <div className="container">
            <div className="section-header-wrap">
              <span className="section-badge-pill">ULTRA HIGH PUFF</span>
              <h2 className="section-title">AAOK VAPE</h2>
            </div>
            {renderGrid(aaokProducts)}
          </div>
        </section>
      )}

      {/* IGET VAPE Section */}
      {igetProducts.length > 0 && (
        <section className="category-section">
          <div className="container">
            <div className="section-header-wrap">
              <span className="section-badge-pill">POPULAR VAPES</span>
              <h2 className="section-title">IGET VAPE</h2>
            </div>
            {renderGrid(igetProducts)}
          </div>
        </section>
      )}

      {/* VAPE KITS Section */}
      {kitProducts.length > 0 && (
        <section className="category-section">
          <div className="container">
            <div className="section-header-wrap">
              <span className="section-badge-pill">KITS, PODS & COILS</span>
              <h2 className="section-title">VAPE KITS</h2>
            </div>
            {renderGrid(kitProducts)}
          </div>
        </section>
      )}

      {/* TEREA Section */}
      {tereaProducts.length > 0 && (
        <section className="category-section">
          <div className="container">
            <div className="section-header-wrap">
              <span className="section-badge-pill">HEATED TOBACCO</span>
              <h2 className="section-title">TEREA</h2>
            </div>
            {renderGrid(tereaProducts)}
          </div>
        </section>
      )}

      {/* Content Sections */}
      <section className="info-section">
        <div className="container">
          <div className="info-card-container">
            <div className="section-header-wrap">
              <span className="section-badge-pill">ABOUT OUR STORE</span>
              <h2 className="info-heading">Vape Shop Ahmedabad – Premium Disposable Vapes, Vape Kits &amp; Pods</h2>
            </div>
            <p className="info-text">Welcome to Vape Shop Ahmedabad, your trusted vape store in Ahmedabad (Amdavad), Gujarat, delivering to SG Highway, Bodakdev, Sindhu Bhavan Road, Prahlad Nagar, Satellite, Navrangpura, CG Road and every part of the city. Our collection ranges from Elf Bar disposables (TE6000, EP8000, FS18000, Raya D3 Pro, Ice King Pro up to 40,000 puffs) and ultra high-puff AAOK devices (up to 90,000 puffs) to the IGET MOVE B50000 dual-flavour vape, VOOPOO Drag and Argus kits, Uwell Caliburn pods, coils and TEREA sticks for IQOS ILUMA. Whether you are a beginner or an experienced vaper, our store provides high-quality products to suit every preference.</p>

            <div className="section-header-wrap" style={{ marginTop: '40px' }}>
              <span className="section-badge-pill">OUR ADVANTAGES</span>
              <h3 className="info-heading-sub">Why Choose Vape Shop Ahmedabad?</h3>
            </div>
            
            <ul className="info-list">
              <li>
                <div className="info-icon-badge">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span>Premium and 100% authentic vape products.</span>
              </li>
              <li>
                <div className="info-icon-badge">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span>Disposable vapes from 6,000 up to 90,000 puffs, plus vape kits, pods and coils.</span>
              </li>
              <li>
                <div className="info-icon-badge">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span>Popular brands including Elf Bar, AAOK, IGET, VOOPOO, Uwell and more.</span>
              </li>
              <li>
                <div className="info-icon-badge">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span>Competitive pricing on all products.</span>
              </li>
              <li>
                <div className="info-icon-badge">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span>Fast and secure express delivery across all of Ahmedabad.</span>
              </li>
              <li>
                <div className="info-icon-badge">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span>Dedicated customer support for all enquiries.</span>
              </li>
            </ul>

            <div className="section-header-wrap" style={{ marginTop: '40px' }}>
              <span className="section-badge-pill">DELIVERY AREAS</span>
              <h3 className="info-heading-sub">Vape Delivery Across Ahmedabad</h3>
            </div>
            <p className="info-text">Looking for a vape shop near you in Ahmedabad? We deliver to every major area of the city. Pick yours to see delivery details.</p>
            <ul className="loc-area-links home-areas">
              {locations.map((l) => (
                <li key={l.slug}>
                  <Link href={`/vape-shop/${l.slug}`}>Vape Shop {l.name}</Link>
                </li>
              ))}
            </ul>

            <div className="section-header-wrap" style={{ marginTop: '40px' }}>
              <span className="section-badge-pill">AHMEDABAD &amp; GUJARAT</span>
              <h2 className="info-heading">Vape Shop Ahmedabad – Online Vape Delivery in Ahmedabad &amp; Gujarat</h2>
            </div>
            <p className="info-text">
              Searching for a <strong>vape shop in Ahmedabad</strong> or a <strong>vape store near me</strong>? Ahmedabad and Amdavad are the same city, and we serve all of it. As an online vape shop in Ahmedabad, we offer <strong>online vape delivery in Ahmedabad</strong> in 30-40 minutes: pick your vape, message us on WhatsApp and we bring it to your door. Our <Link href="/vape-shop-ahmedabad">vape shop Ahmedabad page</Link> and <Link href="/online-vape-delivery-ahmedabad">online vape delivery Ahmedabad page</Link> explain how it works.
            </p>
            <p className="info-text">
              Looking for <strong>IQOS TEREA in Ahmedabad</strong>? We stock <Link href="/iqos-terea-ahmedabad">TEREA sticks for IQOS ILUMA</Link>. Outside Ahmedabad, we take WhatsApp orders for <Link href="/vape-delivery-gandhinagar">vape delivery in Gandhinagar</Link>, <Link href="/vape-delivery-vadodara">vape delivery in Vadodara</Link>, <Link href="/vape-delivery-surat">Surat</Link> and the rest of <Link href="/vape-shop-gujarat">Gujarat</Link>, and confirm delivery for your address before dispatch.
            </p>
            <ul className="loc-area-links home-areas">
              {landings.map((l) => (
                <li key={l.slug}>
                  <Link href={`/${l.slug}`}>{l.h1} {l.h1Span}</Link>
                </li>
              ))}
            </ul>

            <div className="section-header-wrap" style={{ marginTop: '40px' }}>
              <span className="section-badge-pill">FAQ</span>
              <h3 className="info-heading-sub">Vape Shop Ahmedabad: Common Questions</h3>
            </div>
            <div className="pd-policies loc-faq">
              {HOME_FAQS.map((f) => (
                <details key={f.q} className="pd-policy">
                  <summary>{f.q} <span aria-hidden="true">+</span></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
