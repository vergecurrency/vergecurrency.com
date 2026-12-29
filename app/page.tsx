import {
  BookOpen,
  Code2,
  Compass,
  Download,
  ExternalLink,
  Globe2,
  HeartHandshake,
  Laptop,
  Monitor,
  Network,
  ShieldCheck,
  Smartphone,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ExchangeWidget } from "@/components/exchange-widget";
import { HomeHero } from "@/components/home-hero";
import { LogoImage } from "@/components/logo-image";
import { External, ResourceLink, SectionHeading } from "@/components/ui";
import {
  asset,
  exchanges,
  latestMilestones,
  mentions,
  partners,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Verge Currency | Your money. Your future.",
  alternates: { canonical: "/" },
};
const walletFamilies = [
  {
    name: "Verge Core",
    label: "THE FULL EXPERIENCE",
    icon: Monitor,
    platforms: "Windows / macOS / Linux",
    text: "Your wallet. Your node. Connect directly to the Verge network and take control of your payments.",
    href: "https://github.com/vergecurrency/verge/releases/latest",
    tag: "Full node",
    color: "cyan",
  },
  {
    name: "Verge Slim",
    label: "LIGHT ON ITS FEET",
    icon: Laptop,
    platforms: "Windows / macOS / Linux",
    text: "A lightweight desktop wallet. Faster connections and a simple way to send and receive XVG.",
    href: "https://github.com/vergecurrency/VergeSlim/releases",
    tag: "Lightweight",
    color: "pink",
  },
  {
    name: "Verge Mobile",
    label: "READY WHEN YOU ARE",
    icon: Smartphone,
    platforms: "iOS / Android / Meta VR",
    text: "Take Verge with you. Official mobile wallets put everyday payments right in your pocket.",
    href: "/wallets",
    tag: "On the go",
    color: "lime",
  },
];
export default function HomePage() {
  return (
    <>
      <Link className="announcement" href="/milestones">
        <span className="announcement-label">FROM THE NETWORK</span>
        <span>
          {latestMilestones[0]?.title || "Built in the open. Moving forward."}
        </span>
        <ExternalLink size={13} />
      </Link>
      <HomeHero />
      <section className="identity-strip" aria-label="Verge at a glance">
        <div className="container identity-inner">
          <div>
            <strong>2014</strong>
            <span>Independent since day one</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>Open-source software</span>
          </div>
          <div>
            <strong>XVG</strong>
            <span>Our native currency</span>
          </div>
          <div>
            <Globe2 size={25} />
            <span>Built for a connected world</span>
          </div>
        </div>
      </section>
      <section className="section container principles">
        <SectionHeading
          eyebrow="A DIFFERENT KIND OF CURRENCY"
          title="Built for people. Not gatekeepers"
          href="/blockchain-specs"
          action="The technology"
        />
        <div className="principles-grid">
          <div>
            <span className="principle-icon cyan-icon">
              <ShieldCheck size={27} />
            </span>
            <h3>Privacy by design.</h3>
            <p>
              Tor integration adds a layer of network privacy. Choose a
              self-custody wallet and keep control of your keys.
            </p>
            <Link className="text-link" href="/blockchain-specs/#stealthpq">
              Learn about StealthPQ
            </Link>
          </div>
          <div>
            <span className="principle-icon pink-icon">
              <Zap size={27} />
            </span>
            <h3>Made for the everyday.</h3>
            <p>
              Send, receive and spend across borders. Fast transactions and low
              fees make room for real-world use.
            </p>
          </div>
          <div>
            <span className="principle-icon lime-icon">
              <Code2 size={27} />
            </span>
            <h3>Open to everyone.</h3>
            <p>
              No premine. No ICO. An independent project, built openly by a
              global community since 2014.
            </p>
          </div>
        </div>
      </section>
      <section className="section surface-band">
        <div className="container">
          <SectionHeading
            eyebrow="YOUR KEYS. YOUR CURRENCY."
            title="Your Verge. Your way"
            href="/wallets"
            action="All wallets"
          />
          <div className="wallet-family-grid">
            {walletFamilies.map((wallet) => (
              <article
                key={wallet.name}
                className={`wallet-family wallet-family-${wallet.color}`}
              >
                <div className="wallet-card-top">
                  <span className="mono-label">{wallet.label}</span>
                  <wallet.icon size={29} />
                </div>
                <div className="wallet-family-mark">
                  <img
                    src="/images/verge-symbol.png"
                    alt=""
                    width="64"
                    height="64"
                  />
                </div>
                <h3>{wallet.name}</h3>
                <p className="wallet-platforms">{wallet.platforms}</p>
                <p>{wallet.text}</p>
                <div className="wallet-card-bottom">
                  <span className="tag">{wallet.tag}</span>
                  {wallet.href.startsWith("http") ? (
                    <External href={wallet.href} className="text-link">
                      Download <Download size={16} />
                    </External>
                  ) : (
                    <Link href={wallet.href} className="text-link">
                      Explore <Compass size={16} />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="section-note">
            <ShieldCheck size={15} />
            Download official wallets. Back up your recovery phrase. Keep your
            keys private.
          </p>
        </div>
      </section>
      <section className="section container trade-section">
        <div className="trade-copy">
          <p className="eyebrow">MAKE YOUR FIRST MOVE</p>
          <h2>
            Get into
            <br />
            <span className="text-cyan">Verge.</span>
          </h2>
          <p>
            Find XVG on exchanges around the world, or swap from crypto you
            already hold.
          </p>
          <Link href="/get-verge" className="button button-outline">
            <Compass size={18} />
            Explore exchanges
          </Link>
          <div className="exchange-mini-list">
            {exchanges.slice(0, 4).map((exchange) => (
              <External
                key={exchange.title}
                href={exchange.url}
                label={exchange.title}
              >
                <LogoImage src={asset(exchange.img)} name={exchange.title} />
                <span>{exchange.title}</span>
              </External>
            ))}
          </div>
        </div>
        <ExchangeWidget />
      </section>
      <section className="section ecosystem-section">
        <div className="container">
          <SectionHeading
            eyebrow="MORE THAN A TRANSACTION"
            title="A growing world of possibilities"
            href="/vendors"
            action="Spend Verge"
          />
          <div className="ecosystem-grid">
            <div className="ecosystem-statement">
              <span className="mono-label text-pink">
                REAL LIFE / REAL VERGE
              </span>
              <h3>
                Put your
                <br />
                currency
                <br />
                to work<span className="text-cyan">.</span>
              </h3>
              <p>
                Wallets, payments, travel and more. Explore the people and
                projects bringing Verge into everyday life.
              </p>
              <Link href="/business" className="text-link">
                Verge for business <HeartHandshake size={17} />
              </Link>
            </div>
            <div className="partner-grid">
              {partners.slice(0, 6).map((partner) => (
                <External
                  key={partner.name}
                  href={partner.href}
                  className="partner-tile"
                  label={partner.name}
                >
                  <LogoImage src={partner.image} name={partner.name} />
                  <span>
                    {partner.name}
                    <ExternalLink size={13} />
                  </span>
                </External>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section container">
        <SectionHeading
          eyebrow="ALWAYS MOVING FORWARD"
          title="Built in the open"
          href="/milestones"
          action="All milestones"
        />
        <div className="latest-grid">
          {latestMilestones.slice(0, 3).map((milestone, index) => (
            <article className="milestone-card" key={milestone.id}>
              <div className="milestone-card-top">
                <span className="mono-label">{milestone.doneDate}</span>
                <span
                  className={`release-tag ${index === 0 ? "release-tag-pink" : ""}`}
                >
                  RELEASED
                </span>
              </div>
              <h3>{milestone.title}</h3>
              <p>{milestone.description}</p>
              {milestone.infoUrl && (
                <External href={milestone.infoUrl} className="text-link">
                  Read more <ExternalLink size={15} />
                </External>
              )}
            </article>
          ))}
        </div>
      </section>
      <section className="community-band">
        <div className="container">
          <div>
            <p className="eyebrow">THIS IS WHAT COMMUNITY LOOKS LIKE</p>
            <h2>
              Independent minds.
              <br />
              <span className="text-pink">One shared future.</span>
            </h2>
            <p>
              You don’t need permission to be part of Verge.
              <br />
              Join the conversation. Build something. Make your mark.
            </p>
            <div className="hero-actions">
              <Link href="/community" className="button button-primary">
                <Globe2 size={18} />
                Find your community
              </Link>
              <External
                href="https://github.com/vergecurrency"
                className="button button-outline"
              >
                <Code2 size={18} />
                Build with us
              </External>
            </div>
          </div>
          <div className="community-symbol" aria-hidden="true">
            <img
              src="/static/img/verge-logo-white.svg"
              alt=""
              width="260"
              height="260"
            />
          </div>
        </div>
      </section>
      <section className="section container resource-section">
        <SectionHeading
          eyebrow="GO A LITTLE DEEPER"
          title="Explore the network"
        />
        <div className="resource-grid">
          <ResourceLink
            title="Block explorer"
            description="Follow Verge blocks and transactions."
            href="https://mempool.vergecurrency.com"
            icon={<Network size={24} />}
          />
          <ResourceLink
            title="Network statistics"
            description="See the network from a new perspective."
            href="https://vergecurrency.network"
            icon={<Globe2 size={24} />}
          />
          <ResourceLink
            title="Guides & answers"
            description="Get started with confidence."
            href="/faq"
            icon={<BookOpen size={24} />}
          />
        </div>
      </section>
      <section className="mentions-band">
        <div className="container">
          <p className="eyebrow">VERGE IN THE CONVERSATION</p>
          <div className="mentions-strip">
            {mentions.slice(0, 12).map((mention) => (
              <External
                key={mention.url}
                href={mention.url}
                label={`${mention.title} (opens in a new tab)`}
              >
                <LogoImage src={asset(mention.img)} name={mention.title} />
              </External>
            ))}
          </div>
          <Link href="/pressreleases" className="text-link">
            More from the press <ExternalLink size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
