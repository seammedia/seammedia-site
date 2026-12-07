import Link from "next/link";

// Small "where we work" strip for the national web design and website maintenance pages (added 4 Nov 2026,
// seo-loop-seam). These pages had no links to the suburb web design pages, so the suburb pages got no authority
// from them. Pass the anchors per page.
export default function LocalWebLinks({ eyebrow, title, copy, links }: {
  eyebrow: string;
  title: string;
  copy: string;
  links: { href: string; label: string }[];
}) {
  return (
    <section className="py-16 px-6 bg-zinc-950 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-3">{eyebrow}</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">{title}</h2>
        <p className="text-zinc-400 leading-relaxed max-w-3xl mb-8">{copy}</p>
        <ul className="flex flex-wrap gap-3">
          {links.map(link => (
            <li key={link.href}>
              <Link href={link.href} className="inline-block rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:border-white/40 transition-colors">{link.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Local SEO strip for the trade niche pages (added 15 Nov 2026, seo-loop-seam, money search "seo dandenong").
// /tradie-seo, /plumber-marketing and /electrician-marketing linked no suburb SEO page, so the owners of the
// "seo <suburb>" searches got nothing from them. Dandenong leads because it was the search worked that day.
// 19 Nov 2026 (money search "seo frankston"): also on /tradie-marketing and /builder-marketing.
// 21 Nov 2026 (money search "seo cranbourne"): also on /landscaper-marketing and /roofer-marketing.
// 24 Nov 2026 (money search "seo mornington peninsula"): AlliedLocalSeoLinks on /ndis-marketing and /allied-health-marketing.
// 26 Nov 2026 (money search "seo frankston"): also on /google-ads-management and /tradie-websites.
// 1 Dec 2026 (money search "seo mornington peninsula"): peninsula anchor now uses the search; also on /construction-marketing.
// 2 Dec 2026 (money search "seo mount eliza"): "SEO in Mount Eliza" added to the strip.
export const localSeoLinks = [
  { href: "/dandenong/seo", label: "SEO in Dandenong" },
  { href: "/frankston/seo", label: "SEO in Frankston" },
  { href: "/mornington/seo", label: "SEO on the Mornington Peninsula" },
  { href: "/mount-eliza/seo", label: "SEO in Mount Eliza" },
  { href: "/cranbourne", label: "SEO in Cranbourne" },
  { href: "/case-studies/the-south-east-fencer", label: "The South East Fencer case study" },
];

// 3 Dec 2026 (money search "seo frankston"): optional lead link, so a page can put one suburb owner first with its
// own anchor (used on /about, /why-seam and /case-studies, which linked no suburb SEO page before).
export function LocalSeoLinks({ title = "Local SEO for trades near us", eyebrow = "Local SEO", lead }: {
  title?: string;
  eyebrow?: string;
  lead?: { href: string; label: string };
}) {
  const links = lead ? [lead, ...localSeoLinks.filter(link => link.href !== lead.href)] : localSeoLinks;
  return (
    <LocalWebLinks
      eyebrow={eyebrow}
      title={title}
      copy="We are based in Mount Eliza and do local SEO for businesses across Dandenong, Frankston, Cranbourne, Mount Eliza, the Mornington Peninsula and Melbourne's south east, including The South East Fencer in the Frankston area."
      links={links}
    />
  );
}

export function AlliedLocalSeoLinks({ title }: { title: string }) {
  return (
    <LocalWebLinks
      eyebrow="Local SEO"
      title={title}
      copy="We are based in Mount Eliza and do local SEO for businesses across the Mornington Peninsula, Frankston, Cranbourne, Dandenong and Melbourne's south east."
      links={[
        { href: "/mornington/seo", label: "SEO on the Mornington Peninsula" },
        ...localSeoLinks.filter(link => link.href !== "/mornington/seo" && !link.href.startsWith("/case-studies")),
      ]}
    />
  );
}

// Digital marketing strip for the national service pages (added 30 Nov 2026, seo-loop-seam, money search
// "digital marketing frankston", owner /frankston). /adwords and /social-media linked no suburb hub, so the owners of
// the "digital marketing (agency) <suburb>" searches got nothing from them. Frankston leads because it was worked that day.
// 7 Dec 2026 (same search): also on /graphic-design, /branding and /photography, which linked no suburb hub.
export function LocalMarketingLinks({ title, copy }: { title: string; copy: string }) {
  return (
    <LocalWebLinks
      eyebrow="Where we work"
      title={title}
      copy={copy}
      links={[
        { href: "/frankston", label: "Digital marketing in Frankston" },
        { href: "/mount-eliza", label: "Digital marketing agency in Mount Eliza" },
        { href: "/mornington", label: "Digital marketing on the Mornington Peninsula" },
        { href: "/dandenong", label: "Digital marketing agency in Dandenong" },
      ]}
    />
  );
}
