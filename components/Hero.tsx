import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Mascot from "./home/Mascot";
import s from "./home/home.module.css";

const clients = [
  ["coles", "Coles", 105, 34],
  ["fujifilm", "Fujifilm", 140, 23],
  ["grilld", "Grill’d", 68, 68],
  ["rydges", "Rydges Hotels & Resorts", 114, 39],
  ["vitasoy", "Vitasoy", 123, 36],
  ["taubmans", "Taubmans", 157, 21],
] as const;

export default function Hero() {
  return (
    <div className={s.wrap}>
      <section className={s.hero} aria-label="Seam Media">
        <div className={s.intro}>
          <h1>Digital<br />marketing<br />that <span>sticks<svg viewBox="0 0 310 24" preserveAspectRatio="none" aria-hidden="true">
            <path fill="currentColor" d="M3 17C56 3 191 -6 285 7Q308 10 307 15Q306 18 292 16C212 8 91 11 9 23Q-2 24 3 17Z" />
          </svg></span>.</h1>
          <p>We’re a Melbourne digital marketing agency helping Australian businesses grow through SEO, Google Ads, social media and web design.</p>
          <div className={s.actions}>
            <a className={`${s.pill} ${s.primary}`} href="#contact">Start a project <ArrowUpRight /></a>
            <a className={`${s.pill} ${s.outline}`} href="#work">Our work <ArrowDown /></a>
          </div>
        </div>
        <Mascot />
      </section>
      <section className={s.clients} aria-label="Clients">
        <Link href="/clients">Trusted by</Link>
        {clients.map(([id, name, width, height]) =>
          <Image key={id} src={`/images/home/${id}.webp`} alt={name} width={width} height={height} unoptimized
            style={{ width: `min(${width}px, ${width / 14}vw)` }} />
        )}
      </section>
    </div>
  );
}
