"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { ArrowDownRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { trackLead } from "@/lib/ads";
import s from "./TradeSearch.module.css";

export default function TradeSearch({ads}: {ads:boolean}) {
  const [status,setStatus]=useState<"idle"|"busy"|"error"|"sent">("idle");
  const lock=useRef(false);
  const slug=ads?"google-ads-for-tradies":"tradie-marketing-plan";
  const title=ads?"Google Ads for tradies":"Marketing for tradies";
  const steps=ads?[
    ["Read the searches","If you install hot water systems, a search for a spare part can cost you a click. We look at the actual searches and exclude work you don’t do."],
    ["Check the suburbs","Compare the locations you pay for with the addresses on your recent quotes. Keep the areas your crew can service profitably."],
    ["Follow the quotes","Separate calls and forms from quotes and booked work. Use the jobs you win to decide which searches deserve more budget."]
  ]:[
    ["Choose the jobs","Tell us which jobs earn their place in your week. A fencing crew might want full boundary replacements within 30 km of home."],
    ["Show the right work","We build pages around those jobs, with local examples, photos and a clear way to request a quote. We update your Google Business Profile too."],
    ["Review what came in","Together we look at which enquiries turned into quotes and booked jobs. That tells us which suburbs and services to focus on next."]
  ];
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if(lock.current) return;
    const data=new FormData(e.currentTarget);
    if(data.get("fax_number")) return;
    lock.current=true;
    setStatus("busy");
    data.set("form", slug+" - 15 minute call request");
    data.set("service", title);
    data.set("message",["Preferred jobs: "+data.get("goal"),"Service area: "+data.get("area"),"Website: "+(data.get("website")||"None supplied"),"Monthly ad spend: "+data.get("spend"),"Contact preference: "+data.get("preference")].join("\n"));
    try {
      const res=await fetch("/api/enquiry",{method:"POST",body:data,headers:{Accept:"application/json"}});
      if(!res.ok || (await res.json()).ok!==true) throw Error();
    } catch {
      lock.current=false;
      setStatus("error");
      return;
    }
    try { await trackLead(slug); } catch { /* A delivered enquiry must never be retried for analytics. */ }
    setStatus("sent");
  }
  return <main className={s.page}>
    <header><Link href="/" className={s.brand}>seam<span>.</span> media</Link><a href="#talk">Talk to Heath <ArrowDownRight size={17}/></a></header>
    <div className={s.hero}>
      <section>
        <div className={s.tag}>Australian trades &nbsp; / &nbsp; {ads?"Google Search":"Local marketing"}</div>
        <h1>{title}<span>.</span></h1>
        <p className={s.lead}>{ads?"Which clicks actually turn into quotes?":"What jobs would you like more of?"}</p>
        <p>{ads?"Bring one recent job to a 15-minute call. We’ll work backwards from what you earned to what you can afford to pay for an enquiry.":"Tell Heath what you want to quote and where you work. In 15 minutes, we’ll pick a practical first step for your website, Google listing or ads."}</p>
        <div className={s.price}>{ads?"Google Ads management with Growth":"Growth with Google Ads or Meta Ads"}<br/><strong>$235</strong> a week + GST <br/>Ad spend is separate. Month to month.</div>
        <a className={s.jump} href="#talk">Request a 15-minute call ↓</a>
      </section>
      <section className={s.card} id="talk">
        {status==="sent"?<div role="status"><CheckCircle2 size={40}/><h2>Thanks, we’ve got it.</h2><p>Heath will be in touch to arrange a time. Your call is still to be confirmed.</p></div>:<>
        <h2>{ads?"Review your Google Ads":"Talk through your next jobs"}</h2>
        <p>Request a 15-minute call with Heath. We’ll confirm a time with you.</p>
        <form onSubmit={submit}>
          <input hidden tabIndex={-1} autoComplete="off" name="fax_number" aria-label="Leave blank"/>
          <label>Your name<input name="name" required autoComplete="name" maxLength={90} pattern=".*\S.*"/></label>
          <label>Mobile<input type="tel" name="phone" required autoComplete="tel" pattern="[+]?[0-9]{8,15}" onChange={e=>{e.target.value=e.target.value.replace(/[ ()-]/g,"")}} title="Enter 8 to 15 digits, optionally starting with +"/></label>
          <label className={s.wide}>Email<input name="email" required type="email" maxLength={160} autoComplete="email"/></label>
          <label className={s.wide}>Jobs you want to quote<input name="goal" required maxLength={160} placeholder={ads?"e.g. Hot water installations":"e.g. Decks and pergolas"}/></label>
          <label>Service area<input name="area" required maxLength={90} placeholder="Suburbs or region"/></label>
          <label>Website (optional)<input name="website" inputMode="url" maxLength={180} placeholder="yourbusiness.com.au"/></label>
          <label>Monthly ad spend<select name="spend" required defaultValue=""><option value="" disabled>Select a range</option>{["None yet","Under $1,000","$1,000 to $2,999","$3,000 or more","Unsure"].map(v=><option key={v}>{v}</option>)}</select></label>
          <label>Arrange via<select name="preference"><option>Email</option><option>Phone</option></select></label>
          <button className={s.wide} disabled={status==="busy"}>{status==="busy"?"Sending…":"Request a 15-minute call"} <ArrowUpRight/></button>
          {status==="error"&&<p className={s.wide} role="alert">We couldn’t confirm delivery. Check your details or email <a href="mailto:contact@seammedia.com.au">contact@seammedia.com.au</a>.</p>}
        </form></>}
      </section>
    </div>
    <div className={s.light}><article>
      <h2>{ads?"Three checks before spending more":"From local search to a booked job"}</h2>
      <div className={s.steps}>{steps.map(([heading,body],i)=><section key={heading}><b>0{i+1}</b><h3>{heading}</h3><p>{body}</p></section>)}</div>
      <aside>{ads?<><h3>What counts as a lead?</h3><p>In a finance campaign we reviewed, Google counted a click to continue a form. That’s a step towards an enquiry. For your business we’d also check that a quote request reached you and ask which jobs you won.</p><Link href="/case-studies/a-finance-client">See the Google Ads report ↗</Link></>:<><h3>The South East Fencer</h3><p>Google Search Console recorded 5,380 organic clicks across 437,000 search impressions in the supplied report. See how visibility changed for a fencing business in south-east Melbourne.</p><Link href="/case-studies/the-south-east-fencer">See the local search report ↗</Link></>}</aside>
      <h3>Need both Google and Meta ads?</h3><p>Complete Growth covers both channels for $350 a week + GST, with media spend paid separately. We’ll discuss whether you have the job volume and budget to support both.</p>
      <a href="#talk">Request a call ↑</a>
    </article></div>
    <footer><a href="mailto:contact@seammedia.com.au">contact@seammedia.com.au</a><Link href="/privacy">Privacy</Link></footer>
  </main>;
}
