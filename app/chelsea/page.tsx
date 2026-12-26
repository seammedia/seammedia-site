import LocalAgencyIntro from "@/components/LocalAgencyIntro";
import Section from "@/components/ui/Section";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import LocationInsights from "@/components/LocationInsights";
import { locationProfiles } from "@/lib/locations";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  // 26 Dec 2026: title, H1 and description lead with SEO; Chelsea has no separate SEO page, so this page covers it.
  title: "SEO Chelsea | Local SEO & Digital Marketing | Seam Media",
  description: "SEO in Chelsea for bayside businesses: Google Maps, clear service pages and reviews that turn local searches into enquiries. Social media and ads too.",
  path: "/chelsea",
});

export default function ChelseaPage() {
  const services = [
    { href: "/social-media", label: "Social Media Marketing", description: "Social media marketing for Chelsea businesses: regular posts and campaigns that show your work to local customers." },
    { href: "/web-design", label: "Website Design", description: "Custom, responsive websites designed to convert visitors into customers." },
    { href: "/seo", label: "SEO", description: "Rank higher in search results and attract more local Chelsea customers." },
    { href: "/graphic-design", label: "Graphic Design", description: "Professional design services for all your branding and marketing materials." },
    { href: "/branding", label: "Branding", description: "Build a memorable brand identity that resonates with your target audience." },
    { href: "/adwords", label: "Google Ads", description: "Drive immediate results with targeted Google Ads campaigns." },
    { href: "/photography", label: "Photography", description: "Professional photography to showcase your business in the best light." },
    { href: "/videography", label: "Videography", description: "Engaging video content that tells your brand story." },
  ];

  return (
    <>
      {/* Hero Section */}
      <Section background="white">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-8">
            SEO &amp; Digital Marketing Agency{' '}
            <span className="relative inline-block px-4">
              <span className="relative z-10 text-white">Chelsea</span>
              <span
                className="absolute inset-0 -inset-x-1 top-[15%] h-[75%] rounded-sm opacity-90"
                style={{
                  backgroundColor: '#5e7986',
                  transform: 'skewX(-5deg)'
                }}
              ></span>
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed mb-8">
            Seam Media provides SEO in Chelsea and nearby bayside suburbs, helping local businesses get found on Google and turn searches into enquiries.
            From local SEO and Google Maps to social media, websites and Google Ads, everything is planned around the work you want more of.
          </p>
        </div>
      </Section>

      <LocalAgencyIntro slug="chelsea" />

      <LocationInsights profile={locationProfiles.chelsea} />

      {/* Services Section */}
      <Section background="gray">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-12 text-center">
            Our{' '}
            <span className="relative inline-block px-4">
              <span className="relative z-10 text-white">Services</span>
              <span
                className="absolute inset-0 -inset-x-1 top-[15%] h-[75%] rounded-sm opacity-90"
                style={{
                  backgroundColor: '#5e7986',
                  transform: 'skewX(-5deg)'
                }}
              ></span>
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.label}</h3>
                <p className="text-gray-700 leading-relaxed">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* Map Section */}
      <Section background="white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-12 text-center">
            Find{' '}
            <span className="relative inline-block px-4">
              <span className="relative z-10 text-white">Us</span>
              <span
                className="absolute inset-0 -inset-x-1 top-[15%] h-[75%] rounded-sm opacity-90"
                style={{
                  backgroundColor: '#5e7986',
                  transform: 'skewX(-5deg)'
                }}
              ></span>
            </span>
          </h2>
          <div className="w-full aspect-[4/3] lg:aspect-[16/9] rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12567.560328556354!2d145.1112942115873!3d-38.04964744880127!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad672a7ee65f51b%3A0x5045675218ce120!2sChelsea%20VIC%203196!5e0!3m2!1sen!2sau!4v1763507864339!5m2!1sen!2sau"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </Section>

      {/* Contact Section */}
      <ContactForm />
    </>
  );
}
