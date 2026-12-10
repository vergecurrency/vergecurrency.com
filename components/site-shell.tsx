"use client";

import {
  BookOpen,
  ChevronDown,
  Code2,
  Compass,
  Download,
  ExternalLink,
  Globe2,
  Heart,
  Menu,
  Network,
  Search,
  Store,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { type Language, useLocale } from "./providers";
import { External } from "./ui";

export type SearchItem = { title: string; href: string; category: string };
const resources = [
  {
    href: "/vendors",
    title: "Vendors",
    description: "Spend XVG in the real world",
    icon: Store,
  },
  {
    href: "/about-us",
    title: "About Verge",
    description: "Independent since 2014",
    icon: Compass,
  },
  {
    href: "/milestones",
    title: "Milestones & News",
    description: "A history of building",
    icon: Network,
  },
  {
    href: "/developers",
    title: "Developers",
    description: "Build on Verge",
    icon: Code2,
  },
  {
    href: "/faq",
    title: "Help & guides",
    description: "Answers to your questions",
    icon: BookOpen,
  },
  {
    href: "/community",
    title: "Community",
    description: "Find your people",
    icon: Users,
  },
  {
    href: "/presskit",
    title: "Brand resources",
    description: "Official Verge assets",
    icon: Download,
  },
];

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand${footer ? " footer-brand" : ""}`}
      aria-label="Verge Currency home"
    >
      <img src="/images/verge-symbol.png" width="34" height="34" alt="" />
      <span>
        verge<span className="brand-currency">currency</span>
        <span className="brand-dot">.</span>
      </span>
    </Link>
  );
}

export function SiteHeader({ items }: { items: SearchItem[] }) {
  const pathname = usePathname();
  const { t } = useTranslation();
  const { language, changeLanguage } = useLocale();
  const [interactive, setInteractive] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const explore = useRef<HTMLDivElement>(null);
  const searchField = useRef<HTMLInputElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const previousPath = useRef(pathname);
  useEffect(() => {
    setInteractive(true);
  }, []);
  const results = items
    .filter(
      (item) =>
        !query ||
        `${item.title} ${item.category}`
          .toLowerCase()
          .includes(query.toLowerCase()),
    )
    .slice(0, 8);
  const openSearch = useCallback(() => {
    dialog.current?.showModal();
    requestAnimationFrame(() => searchField.current?.focus());
  }, []);
  const closeSearch = useCallback(() => {
    dialog.current?.close();
    searchButton.current?.focus();
  }, []);
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    setMobileOpen(false);
    setExploreOpen(false);
    dialog.current?.close();
  }, [pathname]);
  useEffect(() => {
    if (!mobileOpen) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
    };
  }, [mobileOpen]);
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      }
      if (event.key === "Escape") {
        setExploreOpen(false);
        setMobileOpen(false);
        if (dialog.current?.open) {
          event.preventDefault();
          closeSearch();
        }
      }
    };
    const outside = (event: PointerEvent) => {
      if (!explore.current?.contains(event.target as Node))
        setExploreOpen(false);
    };
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", outside);
    };
  }, [openSearch, closeSearch]);
  const current = (href: string) => pathname.replace(/\/$/, "") === href;
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav className="desktop-navigation" aria-label="Main navigation">
            <Link
              href="/wallets"
              className={current("/wallets") ? "active" : ""}
            >
              {t("header.wallets", { defaultValue: "Wallets" })}
            </Link>
            <Link
              href="/get-verge"
              className={current("/get-verge") ? "active" : ""}
            >
              {t("header.get-verge", { defaultValue: "Get Verge" })}
            </Link>
            <Link
              href="/blockchain-specs"
              className={current("/blockchain-specs") ? "active" : ""}
            >
              Blockchain specs
            </Link>
            <External
              href="https://mempool.vergecurrency.com"
              className="nav-explorer"
              label="Explorer (opens in a new tab)"
            >
              Explorer <ExternalLink size={13} />
            </External>
            <div ref={explore} className="explore-navigation">
              <button
                type="button"
                disabled={!interactive}
                aria-expanded={exploreOpen}
                aria-controls="explore-menu"
                onClick={() => setExploreOpen(!exploreOpen)}
              >
                Explore <ChevronDown size={14} />
              </button>
              {exploreOpen && (
                <div className="explore-menu" id="explore-menu">
                  {resources.map((resource) => (
                    <Link
                      key={resource.href}
                      href={resource.href}
                      aria-current={current(resource.href) ? "page" : undefined}
                    >
                      <resource.icon size={18} />
                      <span>
                        <strong>{resource.title}</strong>
                        <small>{resource.description}</small>
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>
          <div className="header-tools">
            <button
              ref={searchButton}
              type="button"
              className="icon-button"
              title="Search the site"
              aria-label="Search the site"
              disabled={!interactive}
              onClick={openSearch}
            >
              <Search size={19} />
            </button>
            <label className="language-select" title="Choose language">
              <Globe2 size={17} />
              <span className="sr-only">Language</span>
              <select
                aria-label="Language"
                disabled={!interactive}
                value={language}
                onChange={(event) =>
                  void changeLanguage(event.target.value as Language)
                }
              >
                <option value="en">EN</option>
                <option value="fr">FR</option>
                <option value="ru">RU</option>
                <option value="ku">KU</option>
              </select>
              <ChevronDown size={12} />
            </label>
            <External
              href="https://github.com/vergecurrency"
              className="icon-button header-github"
              label="Verge on GitHub (opens in a new tab)"
            >
              <Code2 size={20} />
            </External>
            <Link
              href="/wallets"
              className="button button-small button-primary header-download"
            >
              <Download size={16} />
              {t("header.wallets", { defaultValue: "Wallets" })}
            </Link>
            <button
              className="icon-button mobile-toggle"
              type="button"
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              disabled={!interactive}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <nav
            className="mobile-navigation"
            id="mobile-navigation"
            aria-label="Mobile navigation"
          >
            <Link href="/wallets">Wallets</Link>
            <Link href="/get-verge">Get Verge</Link>
            <Link href="/blockchain-specs">Blockchain specs</Link>
            <External
              href="https://mempool.vergecurrency.com"
              label="Explorer (opens in a new tab)"
            >
              Explorer <ExternalLink size={17} />
            </External>
            <details className="mobile-explore">
              <summary>
                Explore <ChevronDown size={18} />
              </summary>
              <div>
                {resources.map((resource) => (
                  <Link
                    key={resource.href}
                    href={resource.href}
                    aria-current={current(resource.href) ? "page" : undefined}
                  >
                    <resource.icon size={18} />
                    {resource.title}
                  </Link>
                ))}
              </div>
            </details>
          </nav>
        )}
      </header>
      <dialog
        className="search-dialog"
        aria-label="Search Verge"
        ref={dialog}
        onCancel={(event) => {
          event.preventDefault();
          closeSearch();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            closeSearch();
          }
        }}
        onClick={(event) => {
          if (event.target === dialog.current) closeSearch();
        }}
        onClose={() => setQuery("")}
      >
        <div className="search-dialog-inner">
          <div className="search-field">
            <Search size={21} />
            <input
              ref={searchField}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              type="search"
              placeholder="Search Verge..."
              aria-label="Search pages"
            />
            <button
              type="button"
              onClick={closeSearch}
              className="icon-button"
              aria-label="Close search"
            >
              <X size={19} />
            </button>
          </div>
          <div className="search-results">
            {results.length ? (
              results.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => dialog.current?.close()}
                >
                  <span>
                    <small>{item.category}</small>
                    <strong>{item.title}</strong>
                  </span>
                  <ExternalLink size={16} />
                </Link>
              ))
            ) : (
              <p className="search-empty">
                No pages found. Try wallets, guides, or community.
              </p>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-intro">
            <Brand footer />
            <p>
              Independent minds.
              <br />
              An open financial future.
            </p>
            <span className="mono-label">COMMUNITY BUILT / SINCE 2014</span>
          </div>
          <div>
            <h3>Use Verge</h3>
            <Link href="/wallets">Get a wallet</Link>
            <Link href="/get-verge">Get XVG</Link>
            <Link href="/vendors">Spend Verge</Link>
            <External href="https://mempool.vergecurrency.com">
              Block explorer
            </External>
          </div>
          <div>
            <h3>Discover</h3>
            <Link href="/about-us">About Verge</Link>
            <Link href="/blockchain-specs">Blockchain specs</Link>
            <Link href="/milestones">Milestones</Link>
            <Link href="/verge-team">Our team</Link>
          </div>
          <div>
            <h3>Get involved</h3>
            <Link href="/developers">Developers</Link>
            <Link href="/community">Community</Link>
            <Link href="/presskit">Press & brand</Link>
            <Link href="/donate">
              Support Verge <Heart size={13} />
            </Link>
          </div>
          <div>
            <h3>Stay connected</h3>
            <External href="https://x.com/vergecurrency">X / Twitter</External>
            <External href="https://discord.gg/vergecurrency">Discord</External>
            <External href="https://t.me/officialxvg">Telegram</External>
            <External href="https://github.com/vergecurrency">GitHub</External>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Verge Currency. Open source. Always.
          </span>
          <div>
            <Link href="/faq">Help</Link>
            <Link href="/faq/privacy">Privacy</Link>
            <Link href="/faq/legal">Legal</Link>
            <Link href="/wallets/terms">Wallet terms</Link>
          </div>
          <span className="footer-built">
            Built by the community<span className="tiny-cross">+</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
