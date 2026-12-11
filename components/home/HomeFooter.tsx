import Link from "next/link";
import { ArrowUp } from "lucide-react";
import Brand from "./Brand";
import s from "./home.module.css";

export default function HomeFooter() {
  return (
    <footer className={s.ink}>
      <div className={`${s.wrap} ${s.footer}`}>
        <div className={s.titleRow}>
          <Brand />
          <a className={s.textLink} href="#top">Back to top <ArrowUp size={18} /></a>
        </div>
        <div className={s.inlineLinks}>
          <Link href="/clients">Clients</Link>
          <Link href="/why-seam">Why Seam?</Link>
          <Link href="/contact">Contact us</Link>
          <Link href="/blog">Blog</Link>
          <a href="https://seam-media-content-manager.vercel.app/login">Client login</a>
          <a href="https://www.instagram.com/seammedia/">Instagram</a>
          <a href="https://www.facebook.com/seammediaaus/">Facebook</a>
          <a href="https://www.linkedin.com/company/seam-media-agency/">LinkedIn</a>
          <a href="https://www.youtube.com/channel/UC62wYiZCDqhzGSHUliZcNSQ">YouTube</a>
          <a href="https://www.tiktok.com/@seammedia">TikTok</a>
          <a href="https://x.com/seammediaaus">X</a>
          <a href="https://au.pinterest.com/seammedia/">Pinterest</a>
          <a href="https://maps.google.com/?cid=18236398314403901553">Google Maps</a>
        </div>
        <div className={s.inlineLinks}>
          <small>© {new Date().getFullYear()} Seam Media</small>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms-and-conditions">Terms and conditions</Link>
        </div>
      </div>
    </footer>
  );
}
