import ContactForm from "@/components/ContactForm";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact Seam Media | Call Heath on 0402 642 746",
  description:
    "Call Heath on 0402 642 746 or email contact@seammedia.com.au. Seam Media is based in Mount Eliza and works with businesses across the Mornington Peninsula and Melbourne's south-east.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      {/* Add top padding for fixed header */}
      <div className="pt-24">
        <header className="mx-auto max-w-4xl px-6 pb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900">Contact Seam Media</h1>
          <p className="mt-4 text-lg text-gray-600">
            Tell me what you are trying to grow and I will help you plan the next step.
          </p>
          <p className="mt-3 text-gray-600">
            I&apos;m based in Mount Eliza on the Mornington Peninsula and work with businesses in Frankston, Mornington, Cranbourne, Dandenong and across Melbourne&apos;s south-east.
          </p>
        </header>
        <ContactForm />
        <p className="mx-auto max-w-4xl px-6 pb-12 text-center text-sm text-gray-500">
          Seam Media is a business name of The Trustee for MAES Family Trust (ABN 47 634 808 862).
        </p>
      </div>
    </>
  );
}
