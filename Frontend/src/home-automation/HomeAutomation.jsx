/* Home automation page, taken from the landing project (app/page.tsx).
   home.css is compiled from that project's Tailwind v4 styles and scoped to .ha-home,
   so it cannot affect other pages. New Tailwind classes added here need it regenerated. */
import { useEffect, useState } from 'react';
import Hero from './components/Hero';
import Scenes from './components/Scenes';
import MoodRoom from './components/MoodRoom';
import DemoForm from './components/DemoForm';
import Motion from './components/Motion';
import ChatBot from './components/ChatBot';
import { Contact, Process, ProductGrid } from './components/Sections';
import { getProducts } from './lib/products';
import { SITE, cld } from './lib/site';
import './home.css';

export default function HomeAutomation() {
  const [products, setProducts] = useState(null);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  if (!products) return <div className="ha-home min-h-screen" />;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': `${SITE.url}#business`,
      name: SITE.name,
      url: SITE.url,
      image: SITE.logo,
      telephone: SITE.phoneDisplay,
      email: SITE.email,
      parentOrganization: { '@type': 'Organization', name: SITE.company, url: SITE.mainSite },
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE.address.street,
        addressLocality: SITE.address.city,
        addressRegion: SITE.address.region,
        postalCode: SITE.address.postalCode,
        addressCountry: SITE.address.country,
      },
      areaServed: 'Gujarat, India',
      sameAs: [SITE.instagram, SITE.facebook],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Trinetra smart home products',
      itemListElement: products.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          name: p.title,
          description: p.description,
          image: cld(p.image, 800),
          category: p.category,
          brand: { '@type': 'Brand', name: 'Trinetra' },
        },
      })),
    },
  ];

  return (
    <div className="ha-home font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Scenes products={products} />
      <MoodRoom panel={products.find((p) => p.key === 'panel')} />
      <ProductGrid products={products} />
      <Process />
      <DemoForm />
      <Contact />
      <ChatBot products={products.map((p) => p.short)} />
      <Motion />
    </div>
  );
}
