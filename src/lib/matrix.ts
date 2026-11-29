import { matrixLocations, type Location } from '@/lib/locations';
import { fitDesc, fitTitle } from '@/lib/seo';
import { services, type Service } from '@/lib/services';

/**
 * Service x suburb pages.
 *
 * Each page draws from two independently varying sources: the service (its own
 * faults, fixes, FAQs and intro) and the suburb (its own route, parking,
 * landmarks and local note). Two pages differ meaningfully whenever either axis
 * differs, which is what keeps 285 pages from reading as one page repeated.
 *
 * Warkworth is deliberately absent from `matrixLocations` — those URLs already
 * exist at /services/{slug}-in-warkworth and duplicating them here would have
 * the two sets competing with each other.
 */

export type MatrixPage = {
  slug: string;
  href: string;
  service: Service;
  location: Location;
  suburb: string;
  metaTitle: string;
  metaDescription: string;
};

function build(): MatrixPage[] {
  const pages: MatrixPage[] = [];

  for (const service of services) {
    for (const location of matrixLocations) {
      const slug = `${service.slug}-in-${location.key}`;
      pages.push({
        slug,
        href: `/${slug}`,
        service,
        location,
        suburb: location.name,
        metaTitle: fitTitle(`${service.shortName} in ${location.name} | NZ Tech Repairs`),
        metaDescription: matrixDescription(service, location),
      });
    }
  }

  return pages;
}

export const matrixPages: MatrixPage[] = build();

const bySlug = new Map(matrixPages.map((page) => [page.slug, page]));

export const getMatrixBySlug = (slug: string) => bySlug.get(slug);

/** Other suburbs for the same service — nearby suburbs float to the top. */
export function siblingSuburbs(page: MatrixPage, limit = 8) {
  const preferred = new Set(page.location.nearby);
  return matrixPages
    .filter((entry) => entry.service.slug === page.service.slug && entry.slug !== page.slug)
    .sort((a, b) => Number(preferred.has(b.location.key)) - Number(preferred.has(a.location.key)))
    .slice(0, limit);
}

/** Other services for the same suburb — the second internal-linking axis. */
export function siblingServices(page: MatrixPage, limit = 8) {
  return matrixPages
    .filter((entry) => entry.location.key === page.location.key && entry.slug !== page.slug)
    .slice(0, limit);
}

/** Lead with the suburb + drive time; keep the service detail only if it fits. */
function matrixDescription(service: Service, location: { name: string; driveTime: string }): string {
  const lead = `${service.name} for ${location.name} — ${location.driveTime} from our Warkworth workshop.`;
  const detail = service.metaDescription.split('.')[0].replace(/^[^—]*— /, '');
  const full = `${lead} ${detail}. 3-month warranty.`;
  return full.length <= 160 ? full : fitDesc(`${lead} Free quote and a 3-month warranty.`);
}

/* ---------- Per-suburb variation (keeps suburb pages from duplicating the service hub) ---------- */

function seed(text: string): number {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

/** A stable, suburb-dependent window onto a list, so sibling pages surface different items. */
function rotate<T>(items: T[], count: number, key: string): T[] {
  if (items.length <= count) return items;
  const start = seed(key) % items.length;
  return Array.from({ length: count }, (_, i) => items[(start + i) % items.length]);
}

export function matrixFixes(page: MatrixPage): string[] {
  return rotate(page.service.fixes, 5, page.location.key);
}

/** Suburb-specific questions first (drive, parking, mail-in), then two rotated service questions. */
export function matrixFaqs(page: MatrixPage): { q: string; a: string }[] {
  const { service, location, suburb } = page;
  return [
    {
      q: `How far is NZ Tech Repairs from ${suburb}?`,
      a: `Our workshop at 8/9 Fairwater Road, Warkworth is ${location.driveTime} from ${suburb}. ${location.travel}`,
    },
    { q: `Is there parking when I come in from ${suburb}?`, a: location.parking },
    {
      q: `Can I send my device from ${suburb} instead of driving in?`,
      a: `Yes. Our mail-in repair service works from anywhere in New Zealand: we assess your device free, quote before any work, and every ${service.shortName.toLowerCase()} job carries the same 3-month warranty.`,
    },
    ...rotate(service.faqs, 2, location.key),
  ];
}

/** Every suburb page for one service — the hub page links down to these. */
export function matrixForService(serviceSlug: string): MatrixPage[] {
  return matrixPages.filter((p) => p.service.slug === serviceSlug);
}
