"use client";
import {
  BookOpen,
  ChevronDown,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Layers3,
  Monitor,
  Search,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { type WalletRecord, wallets } from "@/lib/data";
import { LogoImage } from "./logo-image";
import { EmptyState, External, SectionHeading } from "./ui";

const groups = [
  { key: "all", label: "All wallets" },
  { key: "desktop", label: "Desktop" },
  { key: "mobile", label: "Mobile & VR" },
  { key: "tools", label: "Nodes & tools" },
];
const platformName = (os: string) =>
  ({
    "OS X": "macOS",
    MacOS: "macOS",
    Ubuntu: "Linux",
    RasPi: "Raspberry Pi",
    "Meta Horizon OS": "Meta VR",
  })[os] ||
  os ||
  "Offline";
const walletGroup = (wallet: WalletRecord) =>
  /ios|android|meta/i.test(wallet.os)
    ? "mobile"
    : /paper|docker|flatpak|raspberry/i.test(wallet.name)
      ? "tools"
      : "desktop";
function WalletIcon({ wallet }: { wallet: WalletRecord }) {
  return /ios|android|meta/i.test(wallet.os) ? (
    <Smartphone />
  ) : /rasp/i.test(wallet.os) ? (
    <Cpu />
  ) : /paper/i.test(wallet.name) ? (
    <FileText />
  ) : /docker/i.test(wallet.name) ? (
    <Layers3 />
  ) : (
    <Monitor />
  );
}
const thirdParty = [
  {
    name: "NOW Wallet",
    image: "/static/img/wallets/3rdparty/now-wallet.png",
    href: "https://walletnow.app.link/get",
  },
  {
    name: "Coinomi",
    image: "/static/img/wallets/3rdparty/coinomi.png",
    href: "https://www.coinomi.com/",
  },
  {
    name: "Guarda",
    image: "/static/img/wallets/3rdparty/guarda.png",
    href: "https://guarda.com/",
  },
  {
    name: "Atomic Wallet",
    image: "/static/img/wallets/3rdparty/atomicwallet.png",
    href: "https://atomicwallet.io/verge-wallet",
  },
  {
    name: "Ellipal",
    image: "/static/img/vendors/latest/ellipal.png",
    href: "https://www.ellipal.com",
  },
];
export function WalletDirectory() {
  const [group, setGroup] = useState("all");
  const [platform, setPlatform] = useState("all");
  const [query, setQuery] = useState("");
  const platforms = [
    ...new Set(wallets.map((wallet) => platformName(wallet.os))),
  ];
  const filtered = useMemo(
    () =>
      wallets.filter(
        (wallet) =>
          (group === "all" || walletGroup(wallet) === group) &&
          (platform === "all" || platformName(wallet.os) === platform) &&
          `${wallet.name} ${platformName(wallet.os)}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [group, platform, query],
  );
  return (
    <div className="container directory-page">
      <div className="filter-toolbar">
        <fieldset className="segmented-control" aria-label="Wallet category">
          {groups.map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={group === item.key}
              onClick={() => setGroup(item.key)}
            >
              {item.label}
            </button>
          ))}
        </fieldset>
        <label className="select-control">
          <span className="sr-only">Platform</span>
          <select
            value={platform}
            aria-label="Platform"
            onChange={(event) => setPlatform(event.target.value)}
          >
            <option value="all">All platforms</option>
            {platforms.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <ChevronDown size={15} />
        </label>
      </div>
      <div className="directory-search-row">
        <label className="search-control">
          <Search size={18} />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find your wallet..."
            aria-label="Search wallets"
          />
        </label>
        <span className="result-count" aria-live="polite">
          {filtered.length} wallets
        </span>
      </div>
      {filtered.length ? (
        <div className="wallet-download-grid">
          {filtered.map((wallet) => (
            <article className="wallet-download-card" key={wallet.name}>
              <div className="wallet-download-top">
                <span className="platform-icon">
                  <WalletIcon wallet={wallet} />
                </span>
                <span className="tag">{platformName(wallet.os)}</span>
              </div>
              <h2>{wallet.name}</h2>
              <p>
                {/Slim/.test(wallet.name)
                  ? "A light, fast desktop wallet for everyday Verge."
                  : /Core/.test(wallet.name)
                    ? "The full Verge node and wallet experience."
                    : /iOS|Android/.test(wallet.os)
                      ? "Your Verge, ready to go wherever you do."
                      : /Meta/.test(wallet.os)
                        ? "The Verge wallet on the Meta VR platform."
                        : "Explore this open-source Verge wallet option."}
              </p>
              {wallet.available && wallet.url ? (
                <External href={wallet.url} className="button button-primary">
                  <Download size={17} />
                  Download
                </External>
              ) : (
                <span className="availability-note">
                  Not currently available
                </span>
              )}
              <div className="wallet-secondary-links">
                {wallet.url2 && (
                  <External href={wallet.url2}>
                    <BookOpen size={14} />
                    Instructions
                  </External>
                )}
                {wallet.url3 && (
                  <External href={wallet.url3}>
                    <Code2 size={14} />
                    Source code
                  </External>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState title="No matching wallets">
          Try another platform or clear your search.
        </EmptyState>
      )}
      <div className="security-note">
        <ShieldCheck size={24} />
        <div>
          <h3>Keep your keys. Keep your Verge.</h3>
          <p>
            Back up your recovery phrase offline. Never share it with anyone.
            Always verify the source before downloading a wallet.
          </p>
          <Link href="/faq/wallets">
            Wallet help <ExternalLink size={13} />
          </Link>
        </div>
      </div>
      <section className="section">
        <SectionHeading
          eyebrow="MORE WAYS TO HOLD VERGE"
          title="Community & third-party wallets"
        />
        <p className="section-description">
          These independent services are listed for information, not
          endorsement. Research each provider and its custody model before use.
        </p>
        <div className="third-party-grid">
          {thirdParty.map((wallet) => (
            <External
              key={wallet.name}
              href={wallet.href}
              className="third-party-wallet"
            >
              <LogoImage src={wallet.image} name={wallet.name} />
              <strong>{wallet.name}</strong>
              <ExternalLink size={16} />
            </External>
          ))}
        </div>
      </section>
      <section className="institutional-wallet">
        <div>
          <p className="eyebrow">FOR INSTITUTIONAL USE</p>
          <h2>VergeX / ISO 20022</h2>
          <p>
            Explore the VergeX application and source for ISO 20022 messaging on
            the Verge blockchain.
          </p>
        </div>
        <External
          href="https://github.com/vergecurrency/VergeX/"
          className="button button-outline"
        >
          <Code2 size={17} />
          View VergeX
        </External>
      </section>
      <p className="section-note">
        <Link href="/wallets/terms">Wallet terms and disclaimers</Link>
      </p>
    </div>
  );
}
