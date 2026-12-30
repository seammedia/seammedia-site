import Link from "next/link";
import MetaPixel from "@/components/MetaPixel";
import s from "@/components/TradeSearch.module.css";
import GrowthForm from "./GrowthForm";

export const metadata = {
  title: "Marketing for Australian trades | Seam Media",
  description: "Choose the jobs and suburbs you want to quote. Talk through your website, local SEO, social media and ads with Heath.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://www.seammedia.com.au/tradie-growth" },
};

export default function Page() {
  return <main className={s.page}>
    <MetaPixel />
    <header><Link href="/" className={s.brand}>seam<span>.</span>media</Link><a href="#talk">Talk to Heath ↘</a></header>
    <div className={s.hero}>
      <section>
        <div className={s.tag}>Marketing for Australian trades</div>
        <h1 style={{letterSpacing:"-.048em"}}>What jobs do you want more of<span>?</span></h1>
        <p className={s.lead}>Give me one job type and a suburb.</p>
        <p>I’m Heath from Seam Media. In 15 minutes, we can work through where customers look for that job, what they need to see and how to turn their interest into a quote request.</p>
        <div className={s.price}>
          <strong>Growth</strong> · $235 a week + GST<br/>
          Website, social media, local SEO and one ad channel of your choice, Google or Meta.
          <div className="mt-4"><strong>Complete Growth</strong> · $350 a week + GST<br/>
          Everything in Growth with both Google and Meta ads.</div>
        </div>
        <p>Both are month to month. Ad spend is separate.</p>
        <a className={s.jump} href="#talk">Request a consultation ↓</a>
      </section>
      <GrowthForm/>
    </div>
    <div className={s.light}><article>
      <h2>Say you want more deck builds in Geelong.</h2>
      <div className={s.steps}>
        <section><b>01 / The job</b><h3>Show a finished deck</h3><p>Use a recent build to show the materials, the size and how you handled the slope. Put it where a local homeowner can find it.</p></section>
        <section><b>02 / The enquiry</b><h3>Ask about the site</h3><p>Give the homeowner a simple way to send their suburb, rough dimensions and a photo before you drive out.</p></section>
        <section><b>03 / The result</b><h3>Count the right quotes</h3><p>Separate new deck builds from repair requests. Check which quotes you won before putting more money behind the ads.</p></section>
      </div>
      <a href="#talk">Talk through your own example ↑</a>
    </article></div>
    <footer>Seam Media · Australia <a href="/privacy">Privacy policy</a></footer>
  </main>;
}
