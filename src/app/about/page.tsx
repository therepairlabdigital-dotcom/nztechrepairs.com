import type { Metadata } from 'next';
import IntentPage from '@/components/IntentPage';
import { ClockIcon, PinIcon, ShieldIcon, ToolIcon, TruckIcon } from '@/components/Icons';
import { servicePageSchema } from '@/lib/schema';
import { site } from '@/lib/site';

const URL = `${site.url}/about`;

const faqs = [
  {
    q: 'Where is NZ Tech Repairs?',
    a: `We are at ${site.address.full}. Customers come to us from across Rodney and the Hibiscus Coast, and we take mail-in repairs from anywhere in New Zealand.`,
  },
  {
    q: 'Are repairs done here or sent away?',
    a: 'Every repair is done on our own bench in Warkworth. Nothing is sent away to Auckland or to a third party, which is why most phone screens and batteries are done in about 30 minutes.',
  },
  {
    q: 'What do you repair?',
    a: 'Phones, iPads and tablets, MacBooks, laptops and PCs, TVs, Apple Watches, game consoles and drones, plus data recovery and phone unlocking.',
  },
  {
    q: 'Do I need an appointment?',
    a: `No. Walk in any time during opening hours. If you are driving in from out of town, ring ${site.phone} with your model first and we will confirm the part is in stock.`,
  },
  {
    q: 'What warranty do you give?',
    a: 'Every repair carries a 3-month warranty on the part and the workmanship. Assessment is free, and if we cannot fix it you do not pay.',
  },
];

export const metadata: Metadata = {
  title: 'About NZ Tech Repairs | Warkworth Phone & Computer Repair',
  description:
    'Meet NZ Tech Repairs: Warkworth’s local workshop for phone, computer and TV repairs. Every repair done in-house, with a 3-month warranty.',
  keywords: ['nz tech repairs', 'about us', 'warkworth repair shop', 'local phone repair warkworth'],
  alternates: { canonical: '/about' },
  openGraph: {
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'NZ Tech Repairs — phone & computer repair in Warkworth' }],
    title: 'About NZ Tech Repairs | Warkworth',
    description: 'Warkworth’s local repair workshop for phones, computers, TVs and more.',
    url: URL,
    siteName: site.name,
    locale: 'en_NZ',
    type: 'website',
  },
};

export default function AboutPage() {
  return (
    <IntentPage
      badge={<><PinIcon size={14} />About us</>}
      title={<>Your local <em>Warkworth</em> repair team</>}
      lede="A repair workshop on Fairwater Road, fixing phones, computers and TVs for people across Rodney. Walk in, get a free assessment and a fixed quote, and most phones are done while you wait."
      image="/images/shop-photo.webp"
      imageAlt="The NZ Tech Repairs workshop in Warkworth"
      crumbs={[{ name: 'Home', href: '/' }, { name: 'About' }]}
      stats={[
        { value: '1000+', label: 'Devices repaired' },
        { value: '~30 min', label: 'Most phone repairs' },
        { value: '3 months', label: 'Warranty' },
      ]}
      primaryCta={{ label: 'Get a free quote', href: '/book-a-repair#quote' }}
      bodyTitle={<>Who <em>we are</em></>}
      body={[
        'NZ Tech Repairs is an independent repair workshop at 8/9 Fairwater Road in Warkworth. We fix iPhones, Samsung and Android phones, iPads, MacBooks, laptops, TVs, Apple Watches, game consoles and drones, and we recover data from failed devices.',
        'Every job is done here on our own bench. Nothing is sent away to Auckland, so you can drop a phone off and collect it the same day, and you deal with the people actually doing the repair.',
        'We assess every device free and give you a fixed price before any work starts. If a repair is not worth doing, we tell you that instead.',
      ]}
      checkTitle="What you can count on"
      checks={[
        'Free assessment and a fixed quote before any work',
        'No fix, no fee',
        '3-month warranty on parts and workmanship',
        'Your photos and data left untouched',
        'Walk-ins welcome, no appointment needed',
        'Mail-in repair from anywhere in New Zealand',
      ]}
      cardsTitle={<>How we <em>work</em></>}
      cards={[
        { icon: <ToolIcon />, title: 'Repaired in-house', text: 'Every repair is carried out at our Warkworth workshop, never sent to a third party.' },
        { icon: <ClockIcon />, title: 'Same-day for most jobs', text: 'Most phone screens and batteries are done in about 30 minutes while you wait.' },
        { icon: <ShieldIcon />, title: 'Backed by a warranty', text: 'A 3-month warranty covers both the part we fit and our workmanship.' },
        { icon: <TruckIcon />, title: 'Rodney and beyond', text: 'Customers come from Puhoi to Mangawhai and the Hibiscus Coast, and we take mail-in repairs nationwide.' },
      ]}
      faqs={faqs}
      chips={{
        title: 'Popular repairs',
        links: [
          { label: 'iPhone repair', href: '/services/iphone-repair-in-warkworth' },
          { label: 'Samsung repair', href: '/services/samsung-android-repair-in-warkworth' },
          { label: 'MacBook repair', href: '/services/macbook-repair-in-warkworth' },
          { label: 'Laptop repair', href: '/services/laptop-computer-repair-in-warkworth' },
          { label: 'TV repair', href: '/services/tv-repair-in-warkworth' },
          { label: 'Service areas', href: '/service-areas' },
        ],
      }}
      ctaTitle="Bring it in, or call us first"
      ctaText={`Walk in to 8/9 Fairwater Road, Warkworth, or ring ${site.phone} with your model and we will confirm the part is in stock.`}
      schema={servicePageSchema({
        name: 'About NZ Tech Repairs',
        description: 'Independent phone, computer and TV repair workshop in Warkworth, New Zealand.',
        url: URL,
        crumbs: [
          { name: 'Home', item: site.url },
          { name: 'About', item: URL },
        ],
        faqs,
      })}
    />
  );
}
