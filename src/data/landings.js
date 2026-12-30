// Keyword landing pages (each becomes /<slug>, is listed in the sitemap, footer and home page).
// They target the search phrases people actually type: "vape shop ahmedabad", "online vape delivery ahmedabad",
// "iqos terea ahmedabad", "vape delivery gandhinagar / vadodara", "vape shop gujarat".
//
// Keep the copy honest: the shop is in Ahmedabad. Pages for other cities only say that we can confirm delivery on
// WhatsApp, they do not promise it. Edit the wording here if delivery to those cities changes.
//
// Fields:
//   category - product category shown on the page (null = a mix of everything)
//   panel    - paragraphs for the main text block (HTML-free; the page bolds nothing here)
//   related  - slugs of other landing pages to cross-link
//   maxPrice - only show products at or under this price (Rs.), cheapest first
//   priceTable - true shows a price range per category, computed from data/products.js

import { SITE } from './site';

export const landings = [
  {
    slug: 'vape-shop-ahmedabad',
    metaTitle: 'Vape Shop Ahmedabad | Best Vape Store Near Me in Ahmedabad',
    description:
      'Vape shop in Ahmedabad: original Elf Bar, AAOK, IGET & VOOPOO vapes with 30-40 min delivery. Vape store near me, 24/7 on WhatsApp, COD & UPI.',
    pill: 'Ahmedabad, Gujarat',
    h1: 'Vape Shop',
    h1Span: 'Ahmedabad',
    lead: 'Vape Shop Ahmedabad is a trusted vape store in Ahmedabad for original disposable vapes, vape kits, pods and TEREA sticks. Order on WhatsApp, get express delivery, pay by cash on delivery or UPI.',
    category: null,
    productsHeading: 'Best Selling Vapes in Ahmedabad',
    panelTitle: 'Best Vape Shop in Ahmedabad – Disposable Vapes, Pods & Vape Kits',
    panel: [
      'If you search for a vape shop in Ahmedabad or a vape store near me, you want three things: original products, a fair price and quick delivery. That is what we focus on. Our range covers Elf Bar disposables (TE6000, EP8000, FS18000, Raya D3 Pro, Ice King Pro), AAOK devices up to 90,000 puffs, the IGET MOVE B50000, VOOPOO Drag and Argus kits, Uwell Caliburn pods, coils and TEREA sticks.',
      'Ahmedabad and Amdavad are the same city, and we serve every part of it — from West Ahmedabad to Central and East Ahmedabad. We deliver to SG Highway, Bodakdev, Sindhu Bhavan Road, Prahlad Nagar, Satellite, Vastrapur, Navrangpura, CG Road, Bopal, Thaltej and every sector.',
      'There is no long checkout. Pick a product, tap "Buy on WhatsApp" and send your address. We confirm stock and the delivery time, and your order is packed discreetly. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Is there a vape shop near me in Ahmedabad?',
        a: 'Yes. Vape Shop Ahmedabad delivers vapes to every area of Ahmedabad. Message us on WhatsApp with your location and we will confirm the delivery time, usually 30-40 minutes in most areas.',
      },
      {
        q: 'Which is the best vape shop in Ahmedabad?',
        a: 'Look for a shop that sells original products, shows clear prices and answers on WhatsApp. We stock only genuine Elf Bar, AAOK, IGET, VOOPOO and Uwell products, and most devices carry an original QR code you can verify.',
      },
      {
        q: 'Do you sell disposable vapes in Ahmedabad?',
        a: 'Yes. We sell disposable vapes from 6,000 up to 90,000 puffs in fruity, ice and dessert flavours, along with vape kits, pods and coils.',
      },
      {
        q: 'Can I pay cash on delivery?',
        a: 'Yes. Cash on delivery and UPI are both available for orders in Ahmedabad.',
      },
      {
        q: 'Where to buy vape in Ahmedabad?',
        a: 'Order from Vape Shop Ahmedabad. Pick a product on the website, tap "Buy on WhatsApp" and send your address. We deliver vapes, pods and vape kits across Ahmedabad.',
      },
      {
        q: 'Is this a smoke shop in Ahmedabad?',
        a: 'We are a vape shop. People often search for a smoke shop when they want vapes. We sell disposable vapes, vape kits, pods and TEREA sticks for IQOS ILUMA, and deliver across Ahmedabad.',
      },
    ],
    keywords: [
      'vape shop ahmedabad',
      'vape shop ahmedabad near me',
      'vape in ahmedabad',
      'best vape shop ahmedabad',
      'disposable vape store ahmedabad',
      'vape store near me',
      'vape ahmedabad',
      'vapes ahmedabad',
      'vape store ahmedabad',
      'where to buy vape in ahmedabad',
      'smoke shop ahmedabad',
    ],
    whatsapp: 'Hi, I want to order a vape in Ahmedabad.',
    related: ['online-vape-delivery-ahmedabad', 'order-vape-whatsapp-ahmedabad', 'disposable-vape-ahmedabad', 'vape-price-ahmedabad', 'cheap-vape-ahmedabad', 'vape-shop-open-now-ahmedabad', 'iqos-terea-ahmedabad', 'vape-shop-gujarat'],
  },
  {
    slug: 'online-vape-delivery-ahmedabad',
    metaTitle: 'Online Vape Delivery Ahmedabad | Vape Shop Ahmedabad Online',
    description:
      'Online vape delivery in Ahmedabad in 30-40 min. Order Elf Bar, AAOK, IGET & VOOPOO on WhatsApp. Original products, COD & UPI.',
    pill: 'Online delivery, Ahmedabad',
    h1: 'Online Vape Delivery',
    h1Span: 'Ahmedabad',
    lead: 'Order vapes online in Ahmedabad without leaving home. Browse the range, message us on WhatsApp and get original disposable vapes, pods and vape kits delivered fast across Ahmedabad.',
    category: null,
    productsHeading: 'Order Online in Ahmedabad',
    panelTitle: 'Vape Shop Ahmedabad Online – How Vape Delivery Works',
    panel: [
      'Our online vape shop in Ahmedabad works in three steps. First, choose a product on the website. Second, tap "Buy on WhatsApp" and send your delivery address. Third, we confirm availability, price and delivery time and send your order, usually within 30-40 minutes in most parts of Ahmedabad.',
      'Vape delivery in Ahmedabad covers SG Highway, Bodakdev, Sindhu Bhavan Road, Prahlad Nagar, Satellite, Vastrapur, Thaltej, Navrangpura, CG Road, Bopal, South Bopal and Maninagar. If your area is not listed, send your location and we will check.',
      'Searching for the best vape shop in Ahmedabad online? The shortlist is simple: original products only, prices shown upfront, discreet packing, cash on delivery or UPI, and real people answering on WhatsApp. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you offer online vape delivery in Ahmedabad?',
        a: 'Yes. Place your order on WhatsApp and we deliver to your home, office or PG anywhere in Ahmedabad. Delivery time is usually 30-40 minutes in most areas.',
      },
      {
        q: 'How do I order a vape online in Ahmedabad?',
        a: `Choose a product on the website, tap "Buy on WhatsApp" or message us directly, and share your address. We confirm stock, price and the delivery time before dispatch.`,
      },
      {
        q: 'Do you do vape home delivery in Ahmedabad?',
        a: 'Yes. We deliver to your home, office or PG anywhere in Ahmedabad. Share your address on WhatsApp and we confirm the delivery time.',
      },
      {
        q: 'Is the packaging discreet?',
        a: 'Yes. Orders are packed plainly and delivered to the address you share. Please keep your phone reachable so our rider can find you.',
      },
      {
        q: 'What payment options are there?',
        a: 'Cash on delivery and UPI are available for online orders in Ahmedabad.',
      },
    ],
    keywords: [
      'online vape delivery ahmedabad',
      'vape delivery ahmedabad',
      'vape shop ahmedabad online',
      'best vape shop ahmedabad online',
      'vape online delivery',
      'vape home delivery ahmedabad',
      'vape shop near me home delivery',
      'online order vape shop near me',
      'buy vape in ahmedabad',
      'vape online ahmedabad',
      'vape quick delivery',
    ],
    whatsapp: 'Hi, I want to order a vape online for delivery in Ahmedabad.',
    related: ['vape-shop-ahmedabad', 'vape-shop-open-now-ahmedabad', 'iqos-terea-ahmedabad', 'vape-delivery-vadodara'],
  },
  {
    slug: 'iqos-terea-ahmedabad',
    metaTitle: 'IQOS TEREA Ahmedabad | Buy TEREA Sticks for IQOS ILUMA',
    description:
      'Buy TEREA sticks for IQOS ILUMA in Ahmedabad. Order on WhatsApp for fast delivery. Check current variants and stock, COD & UPI.',
    pill: 'TEREA for IQOS ILUMA',
    h1: 'IQOS TEREA',
    h1Span: 'Ahmedabad',
    lead: 'Looking for IQOS TEREA in Ahmedabad? We stock TEREA heated tobacco sticks for IQOS ILUMA devices and deliver across Ahmedabad. Message us for the variants available today.',
    category: 'TEREA',
    productsHeading: 'TEREA Sticks in Ahmedabad',
    panelTitle: 'TEREA Sticks for IQOS ILUMA in Ahmedabad',
    panel: [
      'TEREA are heated tobacco sticks made for IQOS ILUMA devices. They are heated, not burned. They come in four pack colours (green, blue, purple and red), and the variants in stock change from time to time, so please confirm on WhatsApp before you order.',
      'To buy IQOS TEREA in Ahmedabad, send us a message with the pack colour you want and your address. We confirm availability and the delivery time and send your order with express delivery across Ahmedabad, including SG Highway, Bodakdev, Prahlad Nagar and CG Road.',
      'TEREA sticks work only with IQOS ILUMA devices. For adult users (18+) only. Contains tobacco and nicotine.',
    ],
    faqs: [
      {
        q: 'Where can I buy IQOS TEREA in Ahmedabad?',
        a: 'You can order TEREA sticks for IQOS ILUMA from Vape Shop Ahmedabad on WhatsApp and get delivery across Ahmedabad.',
      },
      {
        q: 'Which IQOS devices work with TEREA sticks?',
        a: 'TEREA sticks are made for IQOS ILUMA devices. They are not compatible with older IQOS devices that use HEETS.',
      },
      {
        q: 'Which TEREA variants do you have?',
        a: 'TEREA comes in four pack colours: green, blue, purple and red. Stock changes, so message us on WhatsApp for what is available today.',
      },
    ],
    keywords: ['iqos terea ahmedabad', 'terea sticks ahmedabad', 'iqos iluma terea ahmedabad', 'buy terea ahmedabad'],
    whatsapp: 'Hi, I want to order TEREA sticks in Ahmedabad.',
    related: ['vape-shop-ahmedabad', 'online-vape-delivery-ahmedabad', 'vape-shop-gujarat'],
  },
  {
    slug: 'vape-delivery-gandhinagar',
    metaTitle: 'Vape Delivery Gandhinagar | Order Vapes on WhatsApp',
    description:
      'Vape delivery in Gandhinagar: order original Elf Bar, AAOK, IGET & VOOPOO vapes on WhatsApp. Send your location to confirm delivery time. COD & UPI.',
    pill: 'Gandhinagar, Gujarat',
    h1: 'Vape Delivery',
    h1Span: 'Gandhinagar',
    lead: 'Need a vape delivered in Gandhinagar? Order original disposable vapes, pods and vape kits from Vape Shop Ahmedabad on WhatsApp. Send your location and we will confirm delivery to Gandhinagar and the time it takes.',
    category: null,
    productsHeading: 'Popular Vapes for Gandhinagar',
    panelTitle: 'Vape Delivery in Gandhinagar – Disposable Vapes, Pods & Kits',
    panel: [
      'Vape Shop Ahmedabad is based in Ahmedabad and also takes orders from Gandhinagar. Delivery time and availability depend on your exact address, so we confirm both on WhatsApp before dispatch. There is no obligation, just message us with your location.',
      'You can order Elf Bar disposables, AAOK devices up to 90,000 puffs, IGET MOVE B50000, VOOPOO vape kits, Uwell pods and TEREA sticks. All products are original, and cash on delivery and UPI are available.',
      'Searching for vape delivery in Gandhinagar? Send your product and address on WhatsApp and we will tell you straight away whether we can deliver and how long it will take. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you deliver vapes to Gandhinagar?',
        a: 'We take orders from Gandhinagar on WhatsApp. Delivery depends on your exact address, so send your location and we will confirm if we can deliver and the delivery time.',
      },
      {
        q: 'How long does vape delivery to Gandhinagar take?',
        a: 'The time depends on your address and traffic. We give you an estimate on WhatsApp before dispatching your order.',
      },
      {
        q: 'What payment options are available?',
        a: 'Cash on delivery and UPI are available. We confirm the payment method when we confirm your order.',
      },
    ],
    keywords: ['vape delivery gandhinagar', 'vape shop gandhinagar', 'vape store gandhinagar', 'buy vape online gandhinagar'],
    whatsapp: 'Hi, I want to order a vape in Gandhinagar. Can you deliver to my location?',
    related: ['vape-delivery-vadodara', 'vape-shop-gujarat', 'online-vape-delivery-ahmedabad'],
  },
  {
    slug: 'vape-delivery-vadodara',
    metaTitle: 'Vape Delivery Vadodara | Order Vapes on WhatsApp',
    description:
      'Vape delivery in Vadodara: order original Elf Bar, AAOK, IGET & VOOPOO vapes on WhatsApp. Send your location to confirm delivery time. COD & UPI.',
    pill: 'Vadodara, Gujarat',
    h1: 'Vape Delivery',
    h1Span: 'Vadodara',
    lead: 'Want a vape delivered in Vadodara? Order original disposable vapes, pods and vape kits from Vape Shop Ahmedabad on WhatsApp. Send your location and we will confirm delivery to Vadodara and the time it takes.',
    category: null,
    productsHeading: 'Popular Vapes for Vadodara',
    panelTitle: 'Vape Delivery in Vadodara – Disposable Vapes, Pods & Kits',
    panel: [
      'Vape Shop Ahmedabad is based in Ahmedabad and also takes orders from Vadodara. Delivery time and availability depend on your exact address, so we confirm both on WhatsApp before dispatch. There is no obligation, just message us with your location.',
      'You can order Elf Bar disposables, AAOK devices up to 90,000 puffs, IGET MOVE B50000, VOOPOO vape kits, Uwell pods and TEREA sticks. All products are original, and cash on delivery and UPI are available.',
      'Searching for vape delivery in Vadodara? Send your product and address on WhatsApp and we will tell you straight away whether we can deliver and how long it will take. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you deliver vapes to Vadodara?',
        a: 'We take orders from Vadodara on WhatsApp. Delivery depends on your exact address, so send your location and we will confirm if we can deliver and the delivery time.',
      },
      {
        q: 'How long does vape delivery to Vadodara take?',
        a: 'The time depends on your address and traffic. We give you an estimate on WhatsApp before dispatching your order.',
      },
      {
        q: 'Are the vapes original?',
        a: 'Yes. We only sell 100% authentic products from Elf Bar, AAOK, IGET, VOOPOO and Uwell. Most devices carry an original QR code you can verify.',
      },
    ],
    keywords: ['vape delivery vadodara', 'vape shop vadodara', 'vape store vadodara', 'buy vape online vadodara'],
    whatsapp: 'Hi, I want to order a vape in Vadodara. Can you deliver to my location?',
    related: ['vape-delivery-gandhinagar', 'vape-shop-gujarat', 'online-vape-delivery-ahmedabad'],
  },
  {
    slug: 'vape-shop-gujarat',
    metaTitle: 'Vape Shop Gujarat | Online Vape Delivery from Ahmedabad',
    description:
      'Vape shop for Gujarat from Ahmedabad: original Elf Bar, AAOK, IGET & VOOPOO. Fast delivery in Ahmedabad, WhatsApp orders from Gujarat. COD & UPI.',
    pill: 'Gujarat',
    h1: 'Vape Shop',
    h1Span: 'Gujarat',
    lead: 'Vape Shop Ahmedabad serves Gujarat from Ahmedabad. We deliver fast across Ahmedabad, and you can message us on WhatsApp from Gandhinagar, Vadodara, Surat and Rajkot to check delivery to your area.',
    category: null,
    productsHeading: 'Popular Vapes in Gujarat',
    panelTitle: 'Online Vape Shop for Gujarat',
    panel: [
      'If you are looking for a vape shop in Gujarat, we are based in Ahmedabad and deliver quickly across the whole city, usually in 30-40 minutes. For other parts of Gujarat, such as Gandhinagar, Vadodara, Surat and Rajkot, send us your location on WhatsApp and we will confirm if we can deliver and how long it will take.',
      'Our range covers Elf Bar disposables, AAOK devices up to 90,000 puffs, IGET MOVE B50000, VOOPOO Drag and Argus kits, Uwell pods and coils, and TEREA sticks for IQOS ILUMA. Everything is original, and cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you have a vape shop in Gujarat?',
        a: 'Our shop is in Ahmedabad, which is part of Gujarat. We deliver across Ahmedabad and take orders from other Gujarat cities on WhatsApp, where we confirm delivery for your address.',
      },
      {
        q: 'Can I order from Gandhinagar, Vadodara or Surat?',
        a: 'Message us your location on WhatsApp. We confirm whether we can deliver to your address and the time it will take before you pay.',
      },
      {
        q: 'Where in Ahmedabad do you deliver fastest?',
        a: 'Most areas of Ahmedabad get delivery in 30-40 minutes, including SG Highway, Bodakdev, Sindhu Bhavan Road, Prahlad Nagar, Satellite and CG Road.',
      },
    ],
    keywords: ['vape shop gujarat', 'vape delivery gujarat', 'online vape shop gujarat', 'vape store gujarat'],
    whatsapp: 'Hi, I want to order a vape in Gujarat. Can you deliver to my location?',
    related: ['vape-shop-ahmedabad', 'vape-delivery-surat', 'vape-delivery-vadodara', 'vape-delivery-gandhinagar'],
  },

  {
    slug: 'elf-bar-ahmedabad',
    metaTitle: 'Elf Bar Ahmedabad | Buy Original Elf Bar Vapes Online',
    description:
      'Buy original Elf Bar vapes in Ahmedabad: TE6000, EP8000, FS18000, Raya D3 Pro, Ice King Pro. Prices shown, fast delivery, COD & UPI.',
    pill: 'Elf Bar in Ahmedabad',
    h1: 'Elf Bar',
    h1Span: 'Ahmedabad',
    lead: 'Order original Elf Bar disposable vapes in Ahmedabad. Pick from TE6000, EP8000, FS18000, Raya D3 Pro and Ice King Pro in fruity, ice and dessert flavours, delivered fast across Ahmedabad.',
    category: 'ELF BAR VAPE',
    productsHeading: 'Elf Bar Vapes in Ahmedabad',
    panelTitle: 'Elf Bar Vape Price & Flavours in Ahmedabad',
    panel: [
      'Elf Bar is one of the most popular disposable vape brands, and we stock a wide range in Ahmedabad: TE6000, EP8000, FS18000, Raya D1, Raya D3 Pro and Ice King Pro, with puff counts from 6,000 up to 40,000. Flavours include Strawberry Grape, Peach Berry, Watermelon Ice, Double Mango, Kiwi Passion Fruit Guava, Durian King and Vanilla Custard.',
      'Elf Bar prices in Ahmedabad are listed on every product card. Ask on WhatsApp for what is in stock today, and we deliver to SG Highway, Bodakdev, Prahlad Nagar, Satellite, CG Road and across Ahmedabad. Cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Where can I buy an Elf Bar in Ahmedabad?',
        a: 'You can order original Elf Bar vapes from Vape Shop Ahmedabad on WhatsApp and get delivery across Ahmedabad.',
      },
      {
        q: 'What is the Elf Bar price in Ahmedabad?',
        a: 'Prices depend on the model and puff count and are shown on each product card. Message us on WhatsApp to confirm the current price and stock.',
      },
      {
        q: 'Is the Elf Bar you sell original?',
        a: 'Yes. We only sell 100% authentic products. Most devices carry an original QR code you can verify.',
      },
    ],
    keywords: ['elf bar ahmedabad', 'elf bar price ahmedabad', 'buy elf bar ahmedabad', 'elf bar vape ahmedabad', 'elf bar ep8000', 'elf bar double mango', 'double mango vape', 'vanilla vape', 'peach berry vape', 'raya d3 flavours'],
    whatsapp: 'Hi, I want to order an Elf Bar in Ahmedabad.',
    related: ['disposable-vape-ahmedabad', 'vape-price-ahmedabad', 'aaok-vape-ahmedabad'],
  },
  {
    slug: 'aaok-vape-ahmedabad',
    metaTitle: 'AAOK Vape Ahmedabad | AAOK 90000, 80000 & 60000 Puffs',
    description:
      'Buy original AAOK vapes in Ahmedabad: AAOK 15000, 60000, ABAC 80000 and 90000 puffs. Prices shown, fast delivery, COD & UPI. Order on WhatsApp.',
    pill: 'AAOK in Ahmedabad',
    h1: 'AAOK Vape',
    h1Span: 'Ahmedabad',
    lead: 'Looking for an AAOK vape in Ahmedabad? We deliver original AAOK disposables from 15,000 up to 90,000 puffs across Ahmedabad. Order on WhatsApp.',
    category: 'AAOK VAPE',
    productsHeading: 'AAOK Vapes in Ahmedabad',
    panelTitle: 'AAOK Vape in Ahmedabad – Ultra High Puff Disposables',
    panel: [
      'AAOK disposables are known for very high puff counts. We offer AAOK 15000, AAOK 60000, AAOK ABAC 80000 and AAOK 90000 in flavours like Cool Mint, Blue Razz Ice, Blueberry Ice, Watermelon Bubble Gum and Cheese Cake. Assorted flavour options are available on some models.',
      'Order on WhatsApp with your address in Ahmedabad. We confirm price, flavour availability and delivery time, and deliver across Ahmedabad. Cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you sell AAOK vapes in Ahmedabad?',
        a: 'Yes. We sell original AAOK 15000, 60000, ABAC 80000 and 90000 disposable vapes with delivery across Ahmedabad.',
      },
      {
        q: 'Which AAOK has the most puffs?',
        a: 'The AAOK 90000 is the highest puff model we list. The ABAC 80000 and AAOK 60000 are the next options.',
      },
    ],
    keywords: ['aaok vape ahmedabad', 'aaok 90000 ahmedabad', 'aaok 80000 ahmedabad', 'aaok vape ahmedabad', 'aaok 90000 puffs', 'aaok 60000 puffs', 'aaok 90k', 'vape 90000 puffs'],
    whatsapp: 'Hi, I want to order an AAOK vape in Ahmedabad.',
    related: ['elf-bar-ahmedabad', 'iget-vape-ahmedabad', 'disposable-vape-ahmedabad'],
  },
  {
    slug: 'iget-vape-ahmedabad',
    metaTitle: 'IGET Vape Ahmedabad | IGET MOVE B50000 Delivery',
    description:
      'Buy the original IGET MOVE B50000 vape in Ahmedabad: dual flavour, 50,000 puffs. Price shown, fast delivery, COD & UPI. Order on WhatsApp.',
    pill: 'IGET in Ahmedabad',
    h1: 'IGET Vape',
    h1Span: 'Ahmedabad',
    lead: 'Order the original IGET MOVE B50000 dual-flavour vape in Ahmedabad. We deliver across Ahmedabad, with cash on delivery and UPI available.',
    category: 'IGET VAPE',
    productsHeading: 'IGET Vape in Ahmedabad',
    panelTitle: 'IGET Vape in Ahmedabad – IGET MOVE B50000',
    panel: [
      'The IGET MOVE B50000 is a dual-flavour disposable vape with up to 50,000 puffs. We stock it in Grape Ice and Blackcurrant and deliver across Ahmedabad.',
      'Order on WhatsApp with your address, and we confirm stock, price and delivery time before dispatch. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Where can I buy an IGET vape in Ahmedabad?',
        a: 'Order the IGET MOVE B50000 from Vape Shop Ahmedabad on WhatsApp and get delivery across Ahmedabad.',
      },
      {
        q: 'How many puffs does the IGET MOVE B50000 have?',
        a: 'It is rated for up to 50,000 puffs and has two flavours in one device.',
      },
    ],
    keywords: ['iget vape ahmedabad', 'iget move b50000 ahmedabad', 'iget vape price ahmedabad', 'iget vape ahmedabad'],
    whatsapp: 'Hi, I want to order an IGET vape in Ahmedabad.',
    related: ['elf-bar-ahmedabad', 'aaok-vape-ahmedabad', 'disposable-vape-ahmedabad'],
  },
  {
    slug: 'vape-kit-ahmedabad',
    metaTitle: 'Vape Kit Ahmedabad | VOOPOO Drag & Argus Pod Kits',
    description:
      'Buy vape kits and pod kits in Ahmedabad: VOOPOO Drag, Argus, Uwell Caliburn, coils and pods. Original, fast delivery, COD & UPI.',
    pill: 'Vape kits & pods',
    h1: 'Vape Kit',
    h1Span: 'Ahmedabad',
    lead: 'Shop refillable vape kits, pod systems, coils and pods in Ahmedabad. VOOPOO Drag and Argus, Uwell Caliburn and more, delivered across Ahmedabad.',
    category: 'VAPE KITS',
    productsHeading: 'Vape Kits, Pods & Coils in Ahmedabad',
    panelTitle: 'Pod Vape & Vape Kits in Ahmedabad',
    panel: [
      'If you prefer a refillable device to a disposable, we stock vape kits and pods in Ahmedabad: VOOPOO Drag 5, Drag 6 and Drag Sub-Ohm kits, VOOPOO Argus A and Argus G3 pod kits, Uwell Caliburn pods, plus replacement coils and empty cartridges.',
      'Message us on WhatsApp if you need help choosing between a pod kit and a sub-ohm kit. We confirm stock and delivery to your address in Ahmedabad. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Where can I buy a vape kit in Ahmedabad?',
        a: 'Order VOOPOO and Uwell vape kits, pods and coils from Vape Shop Ahmedabad on WhatsApp and get delivery across Ahmedabad.',
      },
      {
        q: 'Do you sell replacement coils and pods?',
        a: 'Yes. We stock VOOPOO PnP coils, Argus pods and Uwell Caliburn pods. Message us to check the current stock.',
      },
    ],
    keywords: ['vape kit ahmedabad', 'vape kits', 'pod vape ahmedabad', 'voopoo ahmedabad', 'voopoo drag ahmedabad', 'uwell caliburn ahmedabad', 'argus g3', 'voopoo argus g3', 'argus a pod kit', 'empty pod'],
    whatsapp: 'Hi, I want to order a vape kit in Ahmedabad.',
    related: ['disposable-vape-ahmedabad', 'vape-price-ahmedabad', 'vape-shop-ahmedabad'],
  },
  {
    slug: 'disposable-vape-ahmedabad',
    metaTitle: 'Disposable Vape Ahmedabad | 6000 to 90000 Puffs Delivery',
    description:
      'Buy disposable vapes in Ahmedabad: Elf Bar, AAOK and IGET from 6,000 to 90,000 puffs. Fruity, ice & dessert flavours. Original, COD & UPI.',
    pill: 'Disposable vapes',
    h1: 'Disposable Vape',
    h1Span: 'Ahmedabad',
    lead: 'Shop original disposable vapes in Ahmedabad from 6,000 up to 90,000 puffs. Elf Bar, AAOK and IGET in fruity, ice and dessert flavours, delivered across Ahmedabad.',
    category: null,
    productsHeading: 'Disposable Vapes in Ahmedabad',
    panelTitle: 'Disposable Vapes in Ahmedabad – Brands, Puffs & Flavours',
    panel: [
      'Disposable vapes need no refilling or charging setup. You just use them and replace them. In Ahmedabad we offer Elf Bar (6,000 to 40,000 puffs), AAOK (15,000 to 90,000 puffs) and the IGET MOVE B50000, in fruity, ice and dessert flavours.',
      'See our full range on the shop page, or browse the flavour guide to pick one. Order on WhatsApp with your address and we confirm price, stock and delivery time. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Where can I buy a disposable vape in Ahmedabad?',
        a: 'Order original disposable vapes from Vape Shop Ahmedabad on WhatsApp and get delivery across Ahmedabad.',
      },
      {
        q: 'Which disposable vape has the most puffs?',
        a: 'AAOK 90000 is the highest puff device we list, followed by AAOK ABAC 80000 and the IGET MOVE B50000.',
      },
    ],
    keywords: ['disposable vape ahmedabad', 'disposable vapes ahmedabad', 'buy disposable vape ahmedabad', 'vape flavours ahmedabad'],
    whatsapp: 'Hi, I want to order a disposable vape in Ahmedabad.',
    related: ['elf-bar-ahmedabad', 'aaok-vape-ahmedabad', 'vape-price-ahmedabad'],
  },
  {
    slug: 'vape-price-ahmedabad',
    metaTitle: 'Vape Price in Ahmedabad | Elf Bar, AAOK, IGET Price List',
    description:
      'Vape price list for Ahmedabad: Elf Bar, AAOK, IGET, VOOPOO kits and TEREA with the current price range for each. Fast delivery, COD & UPI.',
    pill: 'Price list',
    h1: 'Vape Price in',
    h1Span: 'Ahmedabad',
    lead: 'See what vapes cost in Ahmedabad. The price range for each brand below is calculated from our live product list. Open a product for the exact price.',
    category: null,
    priceTable: true,
    productsHeading: 'Vapes with Prices',
    panelTitle: 'Vape Price List in Ahmedabad',
    panel: [
      'Vape prices in Ahmedabad depend on the brand, the puff count and the flavour. The table above shows the lowest and highest price for each brand we sell, and every product card below shows its exact price.',
      'Prices can change, so confirm the price and stock on WhatsApp when you order. We deliver across Ahmedabad, and cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'What is the price of a vape in Ahmedabad?',
        a: 'It depends on the brand and model. See the price range for each brand on this page, and the exact price on each product card.',
      },
      {
        q: 'Do prices include delivery?',
        a: 'Message us your address on WhatsApp and we confirm the final amount, including any delivery charge, before you order.',
      },
    ],
    keywords: ['vape price ahmedabad', 'vape price in ahmedabad', 'elf bar price ahmedabad', 'elf bar ep8000 price', 'iget vape price', 'argus g3 price', 'vape price list ahmedabad', 'disposable vape price ahmedabad'],
    whatsapp: 'Hi, can you share the vape price list for Ahmedabad?',
    related: ['cheap-vape-ahmedabad', 'disposable-vape-ahmedabad', 'elf-bar-ahmedabad', 'vape-shop-ahmedabad'],
  },
  {
    slug: 'vape-shop-open-now-ahmedabad',
    metaTitle: 'Vape Shop Open Now Ahmedabad | 24/7 Vape Delivery',
    description:
      'Vape shop open now in Ahmedabad: order 24/7 on WhatsApp for late-night vape delivery. Original Elf Bar, AAOK, IGET & VOOPOO, COD & UPI.',
    pill: 'Open 24/7 on WhatsApp',
    h1: 'Vape Shop Open Now',
    h1Span: 'Ahmedabad',
    lead: 'Need a vape right now in Ahmedabad? Message us on WhatsApp at any hour. We take orders 24/7, and delivery timing at night depends on the area.',
    category: null,
    productsHeading: 'Order Now in Ahmedabad',
    panelTitle: 'Late Night Vape Delivery in Ahmedabad',
    panel: [
      'Our WhatsApp line is open 24/7. If you search for a vape shop open now in Ahmedabad, send us a message with the product and your address, and we confirm stock and the delivery time.',
      'At night, delivery time can vary by area, so we confirm it before dispatch. We deliver across Ahmedabad, including SG Highway, Bodakdev, Prahlad Nagar and CG Road. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Is there a vape shop open now in Ahmedabad?',
        a: 'Yes. Our WhatsApp line is open 24/7. Send us your order and address, and we confirm stock and delivery time.',
      },
      {
        q: 'Do you deliver vapes at night in Ahmedabad?',
        a: 'We take orders at any hour. Night delivery depends on the area, so we confirm the time on WhatsApp before dispatching your order.',
      },
    ],
    keywords: ['vape shop open now ahmedabad', '24 hour vape shop ahmedabad', 'late night vape delivery ahmedabad', 'vape shop near me open now', 'vape store near me now', 'vape near me open now'],
    whatsapp: 'Hi, I want to order a vape in Ahmedabad right now.',
    related: ['vape-shop-ahmedabad', 'online-vape-delivery-ahmedabad', 'disposable-vape-ahmedabad'],
  },
  {
    slug: 'vape-delivery-surat',
    metaTitle: 'Vape Delivery Surat | Order Vapes on WhatsApp',
    description:
      'Vape delivery in Surat: order original Elf Bar, AAOK, IGET & VOOPOO vapes on WhatsApp. Send your location to confirm delivery time. COD & UPI.',
    pill: 'Surat, Gujarat',
    h1: 'Vape Delivery',
    h1Span: 'Surat',
    lead: 'Want a vape delivered in Surat? Order original disposable vapes, pods and vape kits from Vape Shop Ahmedabad on WhatsApp. Send your location and we will confirm delivery to your part of Surat and the time it takes.',
    category: null,
    productsHeading: 'Popular Vapes for Surat',
    panelTitle: 'Vape Delivery in Surat – Disposable Vapes, Pods & Kits',
    panel: [
      'Vape Shop Ahmedabad is based in Ahmedabad and also takes orders from Surat. Delivery time and availability depend on your exact address, so we confirm both on WhatsApp before dispatch. There is no obligation, just message us with your location.',
      'You can order Elf Bar disposables, AAOK devices up to 90,000 puffs, IGET MOVE B50000, VOOPOO vape kits, Uwell pods and TEREA sticks. All products are original, and cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you deliver vapes in Surat?',
        a: 'We take orders from Surat on WhatsApp. Delivery depends on your exact address, so send your location and we will confirm if we can deliver and the delivery time.',
      },
      {
        q: 'Which parts of Surat can you reach fastest?',
        a: 'Areas close to Ahmedabad are usually quickest. We confirm the time for your address on WhatsApp.',
      },
    ],
    keywords: ['vape delivery surat', 'vape shop surat', 'online vape delivery surat', 'buy vape online surat'],
    whatsapp: 'Hi, I want to order a vape in Surat. Can you deliver to my location?',
    related: ['vape-shop-gujarat', 'vape-delivery-vadodara', 'vape-delivery-gandhinagar'],
  },

  {
    slug: 'order-vape-whatsapp-ahmedabad',
    metaTitle: 'Order Vape on WhatsApp Ahmedabad | Vape Order in 30-40 Min',
    description:
      'Order vape on WhatsApp in Ahmedabad: pick a product, send your address, get fast delivery. Original Elf Bar, AAOK, IGET, COD & UPI.',
    pill: 'WhatsApp ordering',
    h1: 'Order Vape on WhatsApp',
    h1Span: 'Ahmedabad',
    lead: 'No app, no sign-up. To order a vape in Ahmedabad, pick a product, tap "Buy on WhatsApp" and send your address. We confirm and deliver across Ahmedabad.',
    category: null,
    productsHeading: 'Pick a Product and Order on WhatsApp',
    panelTitle: 'How to Order a Vape on WhatsApp in Ahmedabad',
    panel: [
      'Ordering a vape on WhatsApp takes a minute. Open a product, tap "Buy on WhatsApp" and a ready message with the product name and price opens in WhatsApp. Add your address and send it. We reply to confirm stock, the final amount and the delivery time.',
      'The same works for a vape order from anywhere in Ahmedabad: SG Highway, Bodakdev, Sindhu Bhavan Road, Prahlad Nagar, Satellite, Navrangpura, CG Road, Bopal and every area. Pay by cash on delivery or UPI. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'How do I order a vape on WhatsApp?',
        a: 'Choose a product on the website and tap "Buy on WhatsApp". Send the pre-filled message with your delivery address, and we confirm stock, price and delivery time.',
      },
      {
        q: 'What is the WhatsApp number for vape orders in Ahmedabad?',
        a: `Our WhatsApp number is ${SITE.phoneDisplay}. We take orders 24/7.`,
      },
      {
        q: 'Do I need to pay in advance?',
        a: 'Cash on delivery and UPI are available. We confirm the payment method when we confirm your order.',
      },
    ],
    keywords: ['whatsapp vape', 'vape whatsapp', 'vape order', 'order vape online ahmedabad', 'vape order online'],
    whatsapp: 'Hi, I want to order a vape in Ahmedabad.',
    related: ['online-vape-delivery-ahmedabad', 'vape-shop-ahmedabad', 'vape-price-ahmedabad'],
  },
  {
    slug: 'cheap-vape-ahmedabad',
    metaTitle: 'Cheap Vape Ahmedabad | Vapes Under Rs. 2,000 with Delivery',
    description:
      'Budget vapes in Ahmedabad: every vape under Rs. 2,000, cheapest first. Original Elf Bar and AAOK, fast delivery, COD & UPI.',
    pill: 'Budget vapes',
    h1: 'Cheap Vape',
    h1Span: 'Ahmedabad',
    lead: 'Looking for a cheap vape in Ahmedabad? These are all our original vapes under Rs. 2,000, listed cheapest first. Order on WhatsApp for delivery across Ahmedabad.',
    category: null,
    maxPrice: 2000,
    productsHeading: 'Vapes Under Rs. 2,000',
    panelTitle: 'Budget Vapes in Ahmedabad – Best Value Under Rs. 2,000',
    panel: [
      'A lower price should not mean a copy. Every vape on this page is original, with the cheapest options first. Elf Bar TE6000 and EP8000 are among our lowest-priced disposables, and AAOK 15000 is an option if you want a different brand.',
      'Prices on this page come from our live product list, so they stay up to date. Confirm the final amount on WhatsApp when you order. We deliver across Ahmedabad, and cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'What is the cheapest vape in Ahmedabad?',
        a: 'The cheapest vapes we sell are listed first on this page. Prices come from our live product list.',
      },
      {
        q: 'Are cheap vapes original?',
        a: 'Yes. We only sell 100% authentic products. Most devices carry an original QR code you can verify.',
      },
    ],
    keywords: ['cheap vape ahmedabad', 'vape under 2000', 'vape under 1800', 'budget vape ahmedabad', 'cheap vapes near me'],
    whatsapp: 'Hi, I want a budget vape in Ahmedabad.',
    related: ['vape-price-ahmedabad', 'elf-bar-ahmedabad', 'disposable-vape-ahmedabad'],
  },
];

export const getLanding = (slug) => landings.find((l) => l.slug === slug);
