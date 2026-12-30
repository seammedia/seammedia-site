import Link from "next/link";
import s from "./home.module.css";

// Added 15 Oct 2026: the home page linked the suburb pages only from the footer. Descriptive links from the
// strongest page help /mount-eliza and /frankston, which sit at positions 8-15 for agency searches.
// 19 Oct 2026: suburbs with an SEO page also link it ("SEO in <suburb>"), since service searches such as
// "seo frankston" belong to the /seo sub-page while agency searches belong to the hub.
// 22 Oct 2026: Frankston is the exception: /frankston/seo owns every Frankston SEO search, so the hub link drops "SEO".
// 3 Nov 2026: Mornington's SEO link names the peninsula too ("seo mornington peninsula" is its biggest search).
// 28 Oct 2026: optional web link for suburbs whose web design page is a money-search owner ("web design frankston").
// 24 Dec 2026: the 12 Dec redesign folded this section behind a toggle, so its links had no visible text around them.
// One visible sentence now links the pages for the biggest local searches; the full list stays in the toggle.
// 26 Dec 2026: Cranbourne added to that sentence. 28 Dec 2026: Frankston hub added ("digital marketing frankston"), the only Frankston money page it missed.
// 30 Dec 2026: Dandenong SEO page added; the sentence linked only the Dandenong hub.
const areas: { href: string; label: string; seo?: { href: string; label: string }; web?: { href: string; label: string } }[] = [
  { href: "/mount-eliza", label: "SEO and digital marketing agency in Mount Eliza", seo: { href: "/mount-eliza/seo", label: "SEO in Mount Eliza" } },
  { href: "/frankston", label: "Digital marketing agency in Frankston", seo: { href: "/frankston/seo", label: "SEO company in Frankston" }, web: { href: "/frankston/web-design", label: "Web design in Frankston" } },
  { href: "/mornington", label: "Digital marketing agency in Mornington", seo: { href: "/mornington/seo", label: "SEO in Mornington and the Mornington Peninsula" } },
  { href: "/dandenong", label: "Digital marketing agency in Dandenong", seo: { href: "/dandenong/seo", label: "SEO company in Dandenong" } },
  { href: "/cranbourne", label: "SEO and marketing agency in Cranbourne" },
  { href: "/chelsea", label: "SEO and digital marketing in Chelsea" },
  { href: "/hampton", label: "Digital marketing in Hampton" },
  { href: "/brighton", label: "Digital marketing in Brighton" },
];

export default function LocalAreas() {
  return (
    <>
      <p className={s.areasLead}>
        Close to home, I look after <Link href="/frankston">digital marketing in Frankston</Link>,{" "}
        <Link href="/frankston/seo">SEO in Frankston</Link>,{" "}
        <Link href="/frankston/web-design">web design in Frankston</Link>,{" "}
        <Link href="/mornington/seo">SEO on the Mornington Peninsula</Link>,{" "}
        <Link href="/cranbourne">SEO in Cranbourne</Link>,{" "}
        <Link href="/dandenong/seo">SEO in Dandenong</Link> and{" "}
        <Link href="/dandenong">marketing for Dandenong businesses</Link>.
      </p>
      <details className={s.areas}>
        <summary>Explore our local services</summary>
        <div>
          {areas.map(({ href, label, seo, web }) => (
            <div key={href}>
              <Link href={href}>{label}</Link>
              {seo && <Link href={seo.href}>{seo.label}</Link>}
              {web && <Link href={web.href}>{web.label}</Link>}
            </div>
          ))}
        </div>
      </details>
    </>
  );
}
