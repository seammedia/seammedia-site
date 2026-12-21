import TradeSearch from "@/components/TradeSearch";
export const metadata = {
  title: "Marketing for Tradies | Seam Media",
  description: "Talk to Heath about local search, your website and getting more of the jobs you want to quote.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/tradie-marketing-plan" }
};
export default function Page() { return <TradeSearch ads={false} />; }
