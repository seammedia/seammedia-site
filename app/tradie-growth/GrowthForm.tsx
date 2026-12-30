"use client";

import { useRef, useState, type FormEvent } from "react";
import { GA4_ID } from "@/lib/ads";
import s from "@/components/TradeSearch.module.css";

function Choice({name,label,options,wide=false}:{name:string;label:string;options:string[];wide?:boolean}) {
  return <label className={wide?s.wide:undefined}>{label}
    <select required name={name} defaultValue="">
      <option value="" disabled>Choose one</option>
      {options.map(v=><option key={v}>{v}</option>)}
    </select>
  </label>;
}

export default function GrowthForm() {
  const lock = useRef(false);
  const [status,setStatus] = useState("ready");
  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (lock.current || data.get("fax_number")) return;
    lock.current = true;
    setStatus("busy");
    const variant = new URLSearchParams(location.search).get("utm_content");
    const source = variant && ["team","jobs","manager"].includes(variant) ? variant : "direct";
    data.set("form","Tradie Growth | Meta | "+source);
    data.set("service","Growth consultation");
    data.set("message",[
      "Business: "+data.get("business"),"Preferred jobs: "+data.get("goal"),
      "Area: "+data.get("area"),"Website: "+(data.get("website")||"Not provided"),
      "Weekly management excluding GST: "+data.get("management"),
      "Monthly ad spend: "+data.get("media"),"Start: "+data.get("timing"),
      "Contact: "+data.get("preference"),"Creative: "+source
    ].join("\n"));
    try {
      const r = await fetch("/api/enquiry",{method:"POST",body:data,headers:{Accept:"application/json"}});
      if (!r.ok || (await r.json()).ok !== true) throw Error();
    } catch {
      lock.current = false;
      setStatus("error");
      return;
    }
    setStatus("sent");
    const w = window as Window & {fbq?:(...args:unknown[])=>void;gtag?:(...args:unknown[])=>void};
    try { w.fbq?.("track","Lead",{content_name:"Tradie Growth"}); } catch { /* Already delivered. */ }
    try { w.gtag?.("event","generate_lead",{send_to:GA4_ID,form:"tradie-growth"}); } catch { /* Already delivered. */ }
  }
  return <section className={s.card} id="talk">
    {status==="sent" ? <div role="status"><h2>Thanks, your enquiry is in.</h2><p>I’ll email you about the next step. No appointment has been booked yet.</p></div> : <>
    <h2>Request a 15-minute consultation</h2>
    <p>I’ll email you first. If you prefer, we can keep it all by email.</p>
    <form onSubmit={submit}>
      <input name="fax_number" hidden tabIndex={-1} autoComplete="off"/>
      <label>Your name<input required name="name" autoComplete="name" maxLength={90} pattern=".*\S.*"/></label>
      <label>Business name<input required name="business" autoComplete="organization" maxLength={100} pattern=".*\S.*"/></label>
      <label className={s.wide}>Email<input required name="email" autoComplete="email" type="email" maxLength={160}/></label>
      <label className={s.wide}>Jobs you want to quote<input required name="goal" maxLength={160} pattern=".*\S.*" placeholder="e.g. Commercial electrical fit-outs"/></label>
      <label>Suburb or region<input required name="area" maxLength={90} pattern=".*\S.*"/></label>
      <label>Website (optional)<input name="website" inputMode="url" maxLength={160}/></label>
      <Choice wide name="management" label="Weekly management budget (ex GST and ad spend)" options={["Under $235","$235 to $349","$350 or more","Need advice"]}/>
      <Choice name="media" label="Monthly ad spend" options={["None yet","Under $1,000","$1,000 to $2,999","$3,000 or more","Need advice"]}/>
      <Choice name="timing" label="When would you start?" options={["As soon as possible","Within 30 days","In 1 to 3 months","Just researching"]}/>
      <Choice wide name="preference" label="How should I follow up?" options={["Email only","Email to arrange a call"]}/>
      <button type="submit" disabled={status==="busy"} className={s.wide}>{status==="busy"?"Sending…":"Request a consultation"} ↗</button>
      {status==="error" && <p role="alert" className={s.wide}>I couldn’t confirm delivery. Check your email address or email contact@seammedia.com.au.</p>}
      <small className={s.wide}>I’ll use these details to respond to your enquiry. <a href="/privacy">Privacy policy</a></small>
    </form></>}
  </section>;
}
