"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import Brand from "./home/Brand";
import s from "./home/home.module.css";

const links = [
  ["/clients", "Clients"],
  ["/case-studies", "Case Studies"],
  ["/blog", "Blog"],
  ["https://seam-media-content-manager.vercel.app/login", "Client Login"],
] as const;

const serviceLinks = [
  { href: "/marketing-packages", label: "Marketing Packages" },
  { href: "/social-media", label: "Social Media Management" },
  { href: "/web-design", label: "Website Design" },
  { href: "/website-maintenance", label: "Website Maintenance" },
  { href: "/seo", label: "SEO" },
  { href: "/graphic-design", label: "Graphic Design" },
  { href: "/branding", label: "Branding" },
  { href: "/adwords", label: "Google Ads" },
  { href: "/photography", label: "Photography" },
  { href: "/videography", label: "Videography" },
];

function Services() {
  return serviceLinks.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>);
}

function MenuLinks() {
  return links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>);
}

export default function Header({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState<"mobile" | "services" | "hover" | null>(null);
  const servicesOpen = open === "services" || open === "hover";
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const dropdown = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(e: Event) {
      const container = open === "mobile" ? header.current : dropdown.current?.parentElement;
      if (!container?.contains(e.target as Node)) setOpen(null);
    }
    function escape(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      (open === "mobile" ? toggle : dropdown).current?.focus();
      setOpen(null);
    }
    document.addEventListener("focusin", dismiss);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header ref={header} className={home ? s.header : s.innerHeader} onClick={e => {
      if ((e.target as Element).closest("a")) setOpen(null);
    }}>
      <div className={`${s.wrap} ${s.bar}`}>
        <Brand />
        <nav className={s.desktop} aria-label="Main">
          <Link href="/">Home</Link>
          <div className={s.dropdown} onMouseEnter={() => {
            if (!open && window.matchMedia("(hover: hover)").matches) setOpen("hover");
          }} onMouseLeave={e => {
            if (open === "hover" && !e.currentTarget.contains(document.activeElement)) setOpen(null);
          }}>
            <button type="button" ref={dropdown} aria-expanded={servicesOpen} aria-controls="service-links"
              onClick={() => setOpen(open === "services" ? null : "services")}>
              Services <ChevronDown size={16} aria-hidden="true" />
            </button>
            <div id="service-links" className={s.panel} hidden={!servicesOpen}>
              <Services />
            </div>
          </div>
          <MenuLinks />
        </nav>
        <a className={`${s.pill} ${s.talk}`} href="tel:+61402642746" aria-label="Call Seam Media on 0402 642 746">
          <Phone aria-hidden="true" />0402 642 746
        </a>
        <button ref={toggle} className={s.toggle} type="button" aria-label="Navigation menu"
          aria-expanded={open === "mobile"} aria-controls="mobile-nav"
          onClick={() => setOpen(open === "mobile" ? null : "mobile")}>
          {open === "mobile" ? <X /> : <Menu />}
        </button>
        <nav id="mobile-nav" aria-label="Mobile" className={s.mobile} hidden={open !== "mobile"}>
          <Link href="/">Home</Link>
          <details>
            <summary>Services <ChevronDown aria-hidden="true" /></summary>
            <Services />
          </details>
          <MenuLinks />
        </nav>
      </div>
    </header>
  );
}
