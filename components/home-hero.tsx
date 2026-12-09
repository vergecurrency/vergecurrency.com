"use client";
import { Compass, Download, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "react-i18next";

export function HomeHero() {
  const { t } = useTranslation();
  return (
    <section className="home-hero">
      <img
        className="hero-art"
        src="/images/verge-retrowave-hero.webp"
        alt="A brushed-metal Verge emblem illuminated in cyan and pink"
        fetchPriority="high"
        width="1672"
        height="941"
      />
      <div className="hero-scrim" />
      <div className="container hero-content">
        <p className="eyebrow hero-eyebrow">
          <span />
          INDEPENDENT BY NATURE
        </p>
        <h1>
          Verge
          <br />
          Currency<span className="text-cyan">.</span>
        </h1>
        <p className="hero-description">
          Your money. Your future.
          <br />
          <span>
            {t("home.ribbon.text1", {
              defaultValue: "Built for everyday transactions.",
            })}
          </span>
        </p>
        <div className="hero-actions">
          <Link href="/wallets" className="button button-primary">
            <Download size={19} />
            Get a wallet
          </Link>
          <Link href="/about-us" className="button button-outline">
            <Compass size={18} />
            Discover Verge
          </Link>
        </div>
        <p className="hero-footnote">
          <ShieldCheck size={15} />
          No premine. No ICO. Community built.
        </p>
      </div>
      <span className="hero-coordinate mono-label">XVG / OPEN BY NATURE</span>
    </section>
  );
}
