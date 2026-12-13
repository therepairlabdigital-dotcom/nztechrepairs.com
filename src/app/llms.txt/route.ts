import { deviceModels } from '@/lib/devices';
import { locations } from '@/lib/locations';
import { servicePath, services } from '@/lib/services';
import { site } from '@/lib/site';

/**
 * /llms.txt: a plain-text map of the business for AI answer engines (ChatGPT,
 * Perplexity, Google AI Overviews). Generated from the same data as the pages and
 * the sitemap, so it cannot drift out of date.
 */
export const dynamic = 'force-static';

const url = (path: string) => `${site.url}${path}`;

export function GET() {
  const hours = site.hours.map((h) => `${h.days} ${h.open}–${h.close}`).join('; ');
  const body = `# ${site.name}

> Independent phone, computer and TV repair shop in Warkworth, New Zealand. Walk-ins welcome,
> free assessment and a fixed quote before any work, most phone screens and batteries done in
> about 30 minutes, and a 3-month warranty on every repair.

- Address: ${site.address.full}
- Phone: ${site.phone}
- Email: ${site.email}
- Hours: ${hours}
- Service area: Warkworth and the Rodney district, from Puhoi to Mangawhai and the Hibiscus Coast. Mail-in repair nationwide.

## Services

${services.map((s) => `- [${s.name}](${url(servicePath(s.slug))}): ${s.metaDescription}`).join('\n')}

## Specialist pages

- [PS5 Repair](${url('/ps5-repair-warkworth')})
- [PS4 Repair](${url('/ps4-repair-warkworth')})
- [HDMI Port Repair](${url('/hdmi-port-repair-warkworth')})
- [Drone Repair](${url('/drone-repair-warkworth')})
- [Sell Your Phone](${url('/sell-your-phone-warkworth')})
- [Second Hand Phones](${url('/buy-second-hand-phones-warkworth')})
- [WINZ Repair Quotes](${url('/winz-quotes-repair-warkworth')})
- [Business Device Repair](${url('/business-device-repair-warkworth')})
- [Student Device Repair](${url('/student-device-repair-warkworth')})
- [Mail-In Repair NZ](${url('/mail-in-repair-nz')})

## iPhone models we repair

${deviceModels.map((m) => `- [${m.name} repair](${url(m.href)})`).join('\n')}

## Towns we serve

${locations.map((l) => `- [${l.name}](${url(l.href)}): ${l.driveTime}`).join('\n')}

## Information

- [All services](${url('/services')})
- [Service areas](${url('/service-areas')})
- [FAQs](${url('/faqs')})
- [About](${url('/about')})
- [Contact](${url('/contact')})
- [Book a repair](${url('/book-a-repair')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
