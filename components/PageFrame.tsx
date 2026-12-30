"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Header from "./Header";

// The homepage supplies its own full-width navigation and footer.
export default function PageFrame({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const path = usePathname();
  if (path === "/" || path === "/tradie-growth" || path === "/social-199" || path === "/tradie-marketing-plan" || path === "/google-ads-for-tradies") return children;

  return (
    <>
      <Header />
      <main className="pt-16">{children}</main>
      {footer}
    </>
  );
}
