import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AudioQuote from "../AudioQuote";
import LocalAreas from "./LocalAreas";
import StatsBand from "./StatsBand";
import s from "./home.module.css";

export default function WhySeam() {
  return (
    <section className={s.about} id="about">
      <div className={`${s.section} ${s.wrap}`}>
        <div className={s.split}>
          <h2>Meet Seam.</h2>
          <div>
            <p>I’m Heath. I run Seam Media from Mount Eliza on the Mornington Peninsula. I work with businesses across Australia, from local tradies to national retailers.</p>
            <p>When you call, you’re talking to the person building your site or running your ads. I’ll show you where your enquiries come from and what I’d change next.</p>
            <Link className={s.textLink} href="/about">More about Seam <ArrowUpRight size={19} /></Link>
          </div>
        </div>
        <StatsBand />
        <LocalAreas />
      </div>
      <AudioQuote />
    </section>
  );
}
