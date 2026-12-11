import type { Metadata } from "next";
import localFont from "next/font/local";
import { createMetadata } from "@/lib/seo";
import Hero from "@/components/Hero";
import Header from "@/components/Header";
import FeaturedWork from "@/components/home/FeaturedWork";
import Services from "@/components/home/Services";
import WhySeam from "@/components/home/WhySeam";
import FAQ from "@/components/FAQ";
import ContactForm from "@/components/ContactForm";
import HomeFooter from "@/components/home/HomeFooter";
import styles from "@/components/home/home.module.css";

const geist = localFont({
  src: "../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = createMetadata({
  title: "Digital Marketing Agency Melbourne | Seam Media",
  description:
    "Seam Media helps Australian businesses grow with social media management, SEO, web design, Google Ads, branding and content services.",
  path: "/",
  keywords: [
    "digital marketing agency Melbourne",
    "social media management Australia",
    "SEO services Melbourne",
    "web design Melbourne",
  ],
});

export default function Home() {
  return (
    <div className={`${geist.className} ${styles.page}`} id="top">
      <Header home />
      <main>
        <Hero />
        <FeaturedWork />
        <Services />
        <WhySeam />
        <FAQ />
        <section id="contact" className={styles.contact}>
          <div className={styles.wrap}>
            <ContactForm variant="home" />
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
