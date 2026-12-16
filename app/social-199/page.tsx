import Link from "next/link";
import Image from "next/image";
import MetaPixel from "@/components/MetaPixel";
import SampleForm from "./SampleForm";
export const metadata = {
 title: "Social posts from $199 a month + GST | Seam Media",
 description: "Get a free sample Facebook or Instagram post for your business. See how Heath turns job photos into posts and captions.",
 robots: {index:false,follow:false}, alternates:{canonical:"https://www.seammedia.com.au/social-199"}
};
export default function Page(){
 return <main className="min-h-screen bg-[#f7f4ed] text-[#1b211e]">
 <MetaPixel/>
 <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-10">
 <header className="flex items-center justify-between border-b border-black/15 py-5">
 <Link href="/" className="text-2xl font-black tracking-tighter">seam<span className="text-[#ba3c0a]">.</span>media</Link>
 <a className="text-sm font-bold" href="tel:0402642746">0402 642 746</a></header>
 <div className="grid items-start gap-8 pt-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-14">
 <section><p className="mb-4 text-xs font-bold tracking-[.15em] text-[#9e390d]">FACEBOOK + INSTAGRAM</p>
 <h1 className="text-[clamp(2.6rem,5.2vw,4.65rem)] !leading-[.99] tracking-[-.058em]">You finish the job.<br/>I’ll write the post.</h1>
 <p className="mt-5 text-2xl font-bold">From $199 a month + GST</p>
 <p className="mt-3 max-w-md text-lg">I’m Heath from Seam Media. I turn your photos and customer reviews into branded posts and captions. See a free example for your business before you decide.</p>
 <a href="#sample" className="mt-5 inline-block rounded-full bg-[#ff713a] px-6 py-3 font-bold lg:hidden">Get my free sample ↓</a>
 <figure className="relative mt-7 overflow-hidden rounded-2xl bg-[#1b211e] text-white">
 <Image src="/images/case-studies/fencing-cover.jpg" alt="Fencing project" width={900} height={550} priority className="h-52 w-full object-cover opacity-80"/>
 <figcaption className="p-5"><p className="text-[11px] font-bold tracking-widest text-[#ffaf83]">SAMPLE POST  /  LOCAL FENCER</p>
 <p className="mt-2 text-xl font-bold">What would you like to keep out of sight?</p>
 <p className="mt-1 text-sm">Send us a photo of your boundary and your suburb. We’ll talk through your privacy options.</p></figcaption></figure>
 </section><SampleForm/></div></div></main>
}
