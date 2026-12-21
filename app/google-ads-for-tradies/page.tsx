import TradeSearch from "@/components/TradeSearch";
export const metadata = {
  title: "Google Ads for Tradies | Seam Media",
  description: "Review search terms, service areas and quote tracking with Heath. Google Ads management for Australian trades.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/google-ads-for-tradies" }
};
export default function Page() { return <TradeSearch ads />; }
