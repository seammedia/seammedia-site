import { createMetadata } from "@/lib/seo";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { LocalSeoLinks } from "@/components/LocalWebLinks";
import { reviews, GOOGLE_BUSINESS_URL } from "@/lib/reviews";

// 11 Dec 2026: rewritten from a stock "team" template to the facts already on the site
// (/why-seam, StatsBand, lib/reviews.ts, lib/niche-pages.ts, /privacy). Google shows this page for "seam media".
export const metadata = createMetadata({
  title: "About Seam Media | Run by Heath",
  description:
    "Seam Media is run by Heath from Mount Eliza on the Mornington Peninsula: 10+ years helping Australian service businesses grow online, and he does the work himself.",
  path: "/about",
});

const stats = [
  { value: "10+", label: "years helping Australian service businesses grow online" },
  { value: "100+", label: "websites built" },
  { value: "30K+", label: "posts created" },
  { value: "$1M+", label: "ad spend managed across Google and Meta" },
];

const work = [
  { href: "/tradie-marketing", label: "tradies" },
  { href: "/construction-marketing", label: "builders" },
  { href: "/ndis-marketing", label: "NDIS providers" },
  { href: "/allied-health-marketing", label: "allied health providers" },
];

const results = [
  { stat: "5.38k", label: "clicks from Google search", client: "The South East Fencer", href: "/case-studies/the-south-east-fencer" },
  { stat: "A$76k", label: "in Shopify sales over 12 months", client: "Florist client", href: "/case-studies/a-florist" },
];

const quoted = [reviews.khyPhysio, reviews.lacey, reviews.mcgreal];

export default function AboutPage() {
  return (
    <>
      <Section background="gray">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            About Seam Media
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed">
            I&apos;m Heath, and I run Seam Media from Mount Eliza on the Mornington Peninsula.
          </p>
        </div>
      </Section>

      <Section background="white">
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-10 items-center max-w-4xl mx-auto">
          <div aria-hidden="true" className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-seam-400 to-seam-600 text-4xl font-bold text-white">H</div>
          <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
            <h2 className="text-3xl font-bold text-gray-900">You work with the person doing the work</h2>
            <p>
              I&apos;ve worked in digital marketing for more than 10 years, and I do the work myself,
              here in Australia. No account managers and no handballing: the person planning your
              marketing is the person doing it, and you&apos;ll always know who to call.
            </p>
            <p>
              I work with{" "}
              {work.map((w, i) => (
                <span key={w.href}>
                  <Link href={w.href} className="text-[#405e6b] underline underline-offset-4">{w.label}</Link>
                  {i < work.length - 2 ? ", " : i === work.length - 2 ? " and " : ""}
                </span>
              ))}
              , with websites, local SEO, Google Ads and social media.
            </p>
          </div>
        </div>
      </Section>

      <Section background="gray">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="bg-white p-6 rounded-lg shadow-sm text-center">
              <p className="text-4xl font-bold text-gray-900">{s.value}</p>
              <p className="mt-2 text-gray-700">{s.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="white">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Results and reviews</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
          {results.map((r) => (
            <Link key={r.href} href={r.href} className="block rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <p className="text-4xl font-bold text-gray-900">{r.stat}</p>
              <p className="mt-1 text-gray-700">{r.label}</p>
              <p className="mt-3 text-sm text-[#405e6b] underline underline-offset-4">{r.client} case study</p>
            </Link>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {quoted.map((r) => (
            <figure key={r.name} className="flex flex-col rounded-lg bg-gray-50 p-6">
              <blockquote className="flex-grow leading-relaxed text-gray-700">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="mt-5 border-t border-gray-200 pt-4">
                <span className="block font-semibold text-gray-900">{r.name}</span>
                <span className="block text-sm text-gray-600">{r.context}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-gray-600">
          Quoted word for word from Seam Media&apos;s Google Business Profile.{" "}
          <a href={GOOGLE_BUSINESS_URL} target="_blank" rel="noopener noreferrer" className="underline">Read all reviews on Google</a>
        </p>
      </Section>

      <Section background="gray">
        <div className="max-w-3xl mx-auto space-y-4 text-lg text-gray-700 leading-relaxed">
          <h2 className="text-3xl font-bold text-gray-900">How I work</h2>
          <p>
            Month to month, no lock-in. The packages and what each includes are on the{" "}
            <Link href="/marketing-packages" className="text-[#405e6b] underline underline-offset-4">marketing packages</Link> page.
          </p>
          <p className="text-base text-gray-600">
            Seam Media is a business name of The Trustee for MAES Family Trust (ABN 47 634 808 862).
            Call 0402 642 746 or email contact@seammedia.com.au.
          </p>
        </div>
      </Section>

      <LocalSeoLinks eyebrow="Where we work" title="Local SEO from our Mount Eliza base" lead={{ href: "/frankston/seo", label: "SEO company in Frankston" }} />

      <Section background="orange">
        <div className="text-center max-w-3xl mx-auto text-[#151512]">
          <h2 className="text-4xl font-bold mb-6">
            Ready to grow your business?
          </h2>
          <p className="text-xl mb-8">
            Tell me what you&apos;re trying to grow and I&apos;ll help you plan the next step.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary">
              Get in Touch
            </Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
