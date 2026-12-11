import { Star } from "lucide-react";
import { GOOGLE_RATING } from "./GoogleRating";
import s from "./home/home.module.css";

export default function AudioQuote() {
  return (
    <figure className={s.quote}>
      <a href="https://www.google.com/search?q=Seam+Media+reviews">
        <Star size={19} fill="currentColor" /> {GOOGLE_RATING.rating} from {GOOGLE_RATING.count} Google reviews
      </a>
      <blockquote>“Seam Media have been so helpful and have honestly helped so much with getting us on our feet!”</blockquote>
      <figcaption>Margison, Google Reviews</figcaption>
    </figure>
  );
}
