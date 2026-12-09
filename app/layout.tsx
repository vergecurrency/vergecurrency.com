import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/providers";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import pages from "@/content/pages.json";
import "./globals.css";

const space = localFont({
  src: "../public/fonts/space-grotesk.ttf",
  variable: "--font-space",
  display: "swap",
});
const mono = localFont({
  src: "../public/fonts/jetbrains-mono.ttf",
  variable: "--font-mono",
  display: "swap",
});
const searchItems = [
  {
    href: "/blockchain-specs",
    title: "Blockchain specs / PQPoS, PQSMSG and PQ addresses",
    category: "Technology",
  },
  { href: "/wallets", title: "Verge wallets", category: "Get started" },
  {
    href: "/get-verge",
    title: "Get Verge / Exchanges",
    category: "Get started",
  },
  { href: "/vendors", title: "Spend Verge / Vendors", category: "Ecosystem" },
  { href: "/milestones", title: "Milestones", category: "Ecosystem" },
  { href: "/community", title: "Verge community", category: "Community" },
  { href: "/verge-team", title: "The Verge team", category: "Community" },
  {
    href: "/developers",
    title: "Build with Verge / Developers",
    category: "Resources",
  },
  { href: "/guides", title: "Getting started / Guides", category: "Resources" },
  { href: "/business", title: "Verge for business", category: "Ecosystem" },
  ...pages.pages
    .filter((page) => !["developers", "guides", "business"].includes(page.slug))
    .map((page) => ({
      href: `/${page.slug}`,
      title: page.slug === "faq" ? "Frequently asked questions" : page.title,
      category: page.slug.includes("/") ? page.slug.split("/")[0] : "Discover",
    })),
];
export const metadata: Metadata = {
  metadataBase: new URL("https://vergecurrency.com"),
  title: {
    default: "Verge Currency | Your money. Your future.",
    template: "%s | Verge Currency",
  },
  description:
    "An independent, open-source digital currency built for everyday payments. Get a Verge wallet, explore the ecosystem, and join the community.",
  openGraph: {
    type: "website",
    siteName: "Verge Currency",
    images: [
      { url: "/images/verge-retrowave-hero.png", width: 1672, height: 941 },
    ],
  },
  twitter: { card: "summary_large_image", site: "@vergecurrency" },
  icons: {
    icon: "/static/img/icons/favicon-32x32.png",
    apple: "/static/img/icons/apple-touch-icon-152x152.png",
  },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = {
  themeColor: "#101215",
  width: "device-width",
  initialScale: 1,
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${space.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Providers>
          <SiteHeader items={searchItems} />
          <main id="main">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
