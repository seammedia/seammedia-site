"use client";
import {useState,type FormEvent} from "react";
import {ArrowRight} from "lucide-react";
export default function SampleForm(){
 const [busy,setBusy]=useState(false),[done,setDone]=useState(false),[error,setError]=useState("");
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy||done)return;setBusy(true);setError("");
  const data=Object.fromEntries(new FormData(e.currentTarget));
  const q=new URLSearchParams(location.search);
  for(const k of ["utm_source","utm_campaign","utm_content","utm_medium","fbclid"])if(q.has(k))data[k]=q.get(k)!;
  try{
   const r=await fetch("/api/guide-lead",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...data,offer:"social-199"})});
   const result=await r.json();
   if(!r.ok||!result.ok)throw new Error(result.error||"Please try again.");
   setDone(true);
   const w=window as Window & {fbq?:(...args:unknown[])=>void;gtag?:(...args:unknown[])=>void};
   if(!result.duplicate&&!result.dev&&!data.fax_number){
    w.fbq?.("track","Lead",{content_name:"Social sample 199"});
    w.gtag?.("event","generate_lead",{form:"social-199"});
   }
  }catch(err){setError(err instanceof Error?err.message:"Please try again.");}finally{setBusy(false)}
 }
 const fields=[["name","Your name","Sam"],["email","Email","sam@example.com"],["business","Business name","Your trading name"],["social","Instagram handle","@yourbusiness"],["trade","What would you like to promote?","e.g. Timber fencing in Frankston"]];
 return <section id="sample" className="scroll-mt-5 rounded-3xl border border-black/10 bg-white p-6 shadow-lg sm:p-8">
 <h2 className="text-3xl tracking-tight">{done?"Your request is in.":"Get your free sample"}</h2>
 {done?<p role="status" className="mt-4">Thanks! I’ll review your details and email you about your sample. If you have a favourite job photo, reply to my email with it.</p>:
 <form onSubmit={submit} className="mt-4 space-y-3">
 {fields.map(([name,label,hint])=><label className="block text-sm font-semibold" key={name}>{label}
 <input name={name} type={name==="email"?"email":"text"} required maxLength={name==="social"?31:90} pattern={name==="social"?"@?[A-Za-z0-9_.]{1,30}":undefined} placeholder={hint} className="mt-1 block w-full rounded-lg border border-black/25 px-3 py-2.5 text-base font-normal focus:outline-[#c3440f]"/></label>)}
 <input type="hidden" name="fax_number"/>
 <label className="flex items-start gap-2 pt-1 text-xs leading-5 text-gray-600"><input className="mt-1" type="checkbox" name="measurement" value="yes"/>Optional. If I become a customer, Seam may share my hashed email, first payment amount, currency, date and event ID with Meta to measure ads. I can withdraw by emailing Seam.</label>
 {error&&<p role="alert" className="text-red-700">{error}</p>}
 <button disabled={busy} className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#ff713a] px-4 py-4 text-lg font-bold hover:bg-[#ff905b]">{busy?"Sending…":"Get my free sample"}<ArrowRight/></button>
 <p className="text-xs leading-5 text-gray-600">No payment required. I’ll email you about your sample and follow up once. Opt out by replying STOP. <a href="/privacy" className="!underline">Privacy policy</a></p>
 </form>}</section>
}
