import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Footer.module.css';

const SERVICE_LINKS = [
  { label: 'iPhone Repair', href: '/services/iphone-repair-in-warkworth' },
  { label: 'Samsung & Android Repair', href: '/services/samsung-android-repair-in-warkworth' },
  { label: 'MacBook Repair', href: '/services/macbook-repair-in-warkworth' },
  { label: 'Laptop & Computer Repair', href: '/services/laptop-computer-repair-in-warkworth' },
  { label: 'Data Recovery & Backup', href: '/services/data-recovery-in-warkworth' },
  { label: 'TV Repair', href: '/services/tv-repair-in-warkworth' },
];

const COMPANY_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'All Services', href: '/services' },
  { label: 'Service Areas', href: '/service-areas' },
  { label: 'Book a Repair', href: '/book-a-repair' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Payments', href: '/make-a-payment' },
  { label: 'Contact', href: '/contact' },
];

const MORE_LINKS = [
  { label: 'Mail-In Repair (NZ wide)', href: '/mail-in-repair-nz' },
  { label: 'iPhone Repair by Model', href: '/iphone-models' },
  { label: 'WINZ Quotes', href: '/winz-quotes-repair-warkworth' },
  { label: 'Business Repair', href: '/business-device-repair-warkworth' },
  { label: 'Student & School Repair', href: '/student-device-repair-warkworth' },
  { label: 'PS5 Repair', href: '/ps5-repair-warkworth' },
  { label: 'HDMI Port Repair', href: '/hdmi-port-repair-warkworth' },
  { label: 'Drone Repair', href: '/drone-repair-warkworth' },
  { label: 'Sell Your Phone', href: '/sell-your-phone-warkworth' },
  { label: 'Second-Hand Phones', href: '/buy-second-hand-phones-warkworth' },
];

const AREA_LINKS = [
  'warkworth', 'matakana', 'snells-beach', 'sandspit', 'omaha', 'point-wells',
  'algies-bay', 'leigh', 'wellsford', 'te-hana', 'kaiwaka', 'mangawhai',
  'kaipara-flats', 'puhoi', 'waiwera', 'hatfields-beach', 'orewa', 'red-beach',
  'silverdale', 'millwater', 'whangaparaoa',
];

const AREA_LABEL: Record<string, string> = {
  'warkworth': 'Warkworth', 'matakana': 'Matakana', 'snells-beach': 'Snells Beach',
  'sandspit': 'Sandspit', 'omaha': 'Omaha', 'point-wells': 'Point Wells',
  'algies-bay': 'Algies Bay', 'leigh': 'Leigh', 'wellsford': 'Wellsford',
  'te-hana': 'Te Hana', 'kaiwaka': 'Kaiwaka', 'mangawhai': 'Mangawhai',
  'kaipara-flats': 'Kaipara Flats', 'puhoi': 'Puhoi', 'waiwera': 'Waiwera',
  'hatfields-beach': 'Hatfields Beach', 'orewa': 'Orewa', 'red-beach': 'Red Beach',
  'silverdale': 'Silverdale', 'millwater': 'Millwater', 'whangaparaoa': 'Whangaparaoa',
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>

          {/* Brand / Contact */}
          <div className={styles.widget}>
            <Link href="/" aria-label="NZ Tech Repairs home">
              <Image src="/images/original/nztr-logo.png" alt="NZ Tech Repairs Logo" width={333} height={70} className={styles.logo} />
            </Link>
            <p className={styles.contactItem}>
              Fast, professional device repair in Warkworth — phones, tablets, laptops, TVs &amp; data recovery.
            </p>
            <p className={styles.contactItem}>
              <strong>Address:</strong> 8/9 Fairwater Rd, Warkworth, NZ, 0910
            </p>
            <p className={styles.contactItem}>
              <strong>Email:</strong> <a href="mailto:nztechrepairs@gmail.com">nztechrepairs@gmail.com</a>
            </p>
            <p className={styles.contactItem}>
              <strong>Phone:</strong> <a href="tel:0278270002">027-827-0002</a>
            </p>
          </div>

          {/* Services */}
          <div className={styles.widget}>
            <h2 className={styles.widgetTitle}>Our Services</h2>
            <ul className={styles.linkList}>
              {SERVICE_LINKS.map((s) => (
                <li key={s.href}><Link href={s.href}>{s.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className={styles.widget}>
            <h2 className={styles.widgetTitle}>Company</h2>
            <ul className={styles.linkList}>
              {COMPANY_LINKS.map((c) => (
                <li key={c.href}><Link href={c.href}>{c.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* More */}
          <div className={styles.widget}>
            <h2 className={styles.widgetTitle}>More</h2>
            <ul className={styles.linkList}>
              {MORE_LINKS.map((m) => (
                <li key={m.href}><Link href={m.href}>{m.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Payment + Social */}
          <div className={styles.widget}>
            <h2 className={styles.widgetTitle}>Payment Methods</h2>
            <div className={styles.paymentMethods}>
              <Image src="/images/original/after-pay.png" alt="Afterpay" width={144} height={50} />
              <Image src="/images/original/zip-pay.png" alt="Zip Pay" width={144} height={50} />
            </div>

            <h2 className={`${styles.widgetTitle} ${styles.followTitle}`}>Follow Us</h2>
            <div className={styles.socialIcons}>
              <a href="https://www.facebook.com/profile.php?id=61560878084984" target="_blank" rel="noopener noreferrer" className={styles.icon} aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z"/></svg>
              </a>
            </div>
          </div>

        </div>

        <div className={styles.areasStrip}>
          <h2 className={styles.widgetTitle}>Areas We Serve</h2>
          <ul className={styles.areasList}>
            {AREA_LINKS.map((key) => (
              <li key={key}><Link href={`/phone-repair-${key}`}>{AREA_LABEL[key]}</Link></li>
            ))}
          </ul>
        </div>

        <div className={styles.bottom}>
          <p>&copy; 2024–25 NZTechRepairs.com — All Rights Reserved.</p>
          <p>Warkworth, New Zealand</p>
          <a href="https://kiwitechlabs.com" target="_blank" rel="noopener noreferrer" className={styles.designerCredit}>
            <Image src="/assets/brand/kiwitechlabs-logo.webp" width={40} height={40} alt="" unoptimized />
            <span>Designed by <strong>kiwitechlabs.com</strong></span>
          </a>
        </div>
      </div>
    </footer>
  );
}
