"use client";
import { RefreshCw } from "lucide-react";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="not-found container">
      <p className="eyebrow">Something interrupted the connection</p>
      <h1>
        Let’s try that again<span className="text-pink">.</span>
      </h1>
      <button type="button" className="button button-primary" onClick={reset}>
        <RefreshCw size={18} />
        Try again
      </button>
    </section>
  );
}
