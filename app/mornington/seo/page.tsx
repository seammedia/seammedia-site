import SearchLanding from "@/components/SearchLanding";
import { seoPages } from "@/lib/search-pages";
import { createMetadata } from "@/lib/seo";

const page = seoPages["mornington"];
export const metadata = createMetadata({
  title: "Local SEO Mornington Peninsula | Seam Media",
  description: "See how a Mount Eliza agency checks your Google Maps visibility, prioritises local pages and tracks enquiries. Explore the first 90 days.",
  path: page.path,
});
export default function Page() { return <SearchLanding page={page} />; }
