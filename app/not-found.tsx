import { Compass, Home } from "lucide-react";
import Link from "next/link";
export default function NotFound() {
  return (
    <section className="not-found container">
      <Compass size={42} />
      <p className="eyebrow">A little off the grid</p>
      <h1>
        Nothing at this address<span className="text-pink">.</span>
      </h1>
      <p>The page may have moved. There is plenty more to discover.</p>
      <Link href="/" className="button button-primary">
        <Home size={18} />
        Back to Verge
      </Link>
    </section>
  );
}
