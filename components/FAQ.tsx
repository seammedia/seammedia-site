import { Plus } from "lucide-react";
import s from "./home/home.module.css";

const faqs = [
  ["Where should I start?", "Tell us who you want to reach and what a good enquiry or sale looks like for you. We’ll review your current marketing and suggest the first steps for your budget."],
  ["Do I need to sign a long-term contract?", "No. Our services have no lock-in contracts. You can cancel at any time."],
  ["How will I know what’s working?", "We agree on what to measure before we start. Depending on your business, that could be phone calls, quote requests or online orders. Our monthly reports show what changed and how much you spent."],
  ["Can you work with my existing website?", "Yes. We can review your site, improve search visibility and update pages. If you need ongoing help, we offer website maintenance too."],
  ["Do you work outside Melbourne?", "Yes. We’re based on the Mornington Peninsula in Victoria and work with businesses Australia-wide."],
];

export default function FAQ() {
  return (
    <section className={`${s.wrap} ${s.section} ${s.split} ${s.faq}`}>
      <h2>FAQs<span>.</span></h2>
      <div className={s.list}>
        {faqs.map(([question, answer]) =>
          <details key={question} name="faq">
            <summary>{question}<Plus /></summary>
            <p>{answer}</p>
          </details>
        )}
      </div>
    </section>
  );
}
