import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/lib/case-studies";
import s from "./home.module.css";

export default function FeaturedWork() {
  return (
    <section id="work" className={`${s.wrap} ${s.section}`}>
      <div className={s.titleRow}>
        <h2>Selected work<span>.</span></h2>
        <Link href="/case-studies" className={`${s.pill} ${s.outline}`}>All case studies <ArrowUpRight /></Link>
      </div>
      <div className={s.projects}>
        {caseStudies.slice(0, 3).map(study =>
          <Link href={`/case-studies/${study.slug}`} key={study.slug} className={s.project}>
            <div className={s.cover}>
              <Image src={study.cover} alt={study.coverAlt} fill sizes="(max-width: 760px) 90vw, 30vw" />
              <div>
                <strong>{study.cardStat.value}</strong>
                <p>{study.cardStat.label}</p>
              </div>
            </div>
            <h3>{study.name}<ArrowUpRight /></h3>
            <p>{study.category}</p>
          </Link>
        )}
      </div>
    </section>
  );
}
