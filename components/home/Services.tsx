import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import s from "./home.module.css";

const services = [
  {
    title: "SEO & Google Ads",
    text: "Get in front of people searching for what you sell. We work on your Google Business Profile, search rankings and paid campaigns, then track the calls, enquiries and sales they bring in.",
    links: [["SEO", "/seo"], ["Google Ads", "/adwords"]],
  },
  {
    title: "Web design",
    text: "From a single landing page to an online shop, we design around the next step you want customers to take. We can also keep your site up to date after launch.",
    links: [["Web design", "/web-design"], ["Website maintenance", "/website-maintenance"]],
  },
  {
    title: "Social media",
    text: "We plan the calendar, create the posts and look after your community on Instagram, Facebook and LinkedIn. You get to review content before it goes live.",
    links: [["Social media management", "/social-media"]],
  },
  {
    title: "Branding & design",
    text: "Build a recognisable identity with a logo, colours and typography that work everywhere your customers see you, from packaging to their social feeds.",
    links: [["Branding", "/branding"], ["Graphic design", "/graphic-design"]],
  },
  {
    title: "Photography & video",
    text: "Show customers what you do with photos and video of your people, products and events, ready for your website, social channels and ads.",
    links: [["Photography", "/photography"], ["Videography", "/videography"]],
  },
];

const industries = [
  { label: "Marketing for tradies", link: "/tradie-marketing" },
  { label: "SEO for plumbers", link: "/blog/seo-for-plumbers" },
  { label: "Marketing for electricians", link: "/electrician-marketing" },
  { label: "Marketing for builders", link: "/builder-marketing" },
  { label: "NDIS provider marketing", link: "/ndis-marketing" },
  { label: "Allied health marketing", link: "/allied-health-marketing" },
];

export default function Services() {
  return (
    <section className={s.ink} id="services">
      <div className={`${s.wrap} ${s.section}`}>
        <div className={s.split}>
          <div>
            <h2>What we do<span>.</span></h2>
            <Link href="/marketing-packages" className={`${s.pill} ${s.primary}`}>View packages <ArrowUpRight /></Link>
          </div>
          <div className={s.list}>
            {services.map(({ title, text, links }) =>
              <details name="services" key={title}>
                <summary>{title}<Plus /></summary>
                <p>{text}</p>
                <div className={s.inlineLinks}>
                  {links.map(([label, href]) =>
                    <Link href={href} key={href}>{label} <ArrowUpRight size={17} /></Link>
                  )}
                </div>
              </details>
            )}
          </div>
        </div>
        <div className={s.industries}>
          <h3>Industries</h3>
          <div className={s.inlineLinks}>
            {industries.map(({ link, label }) => <Link key={link} href={link}>{label}</Link>)}
          </div>
        </div>
      </div>
    </section>
  );
}
