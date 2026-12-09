import {
  BookOpen,
  Compass,
  ShieldCheck,
  ShoppingBag,
  Wallet,
} from "lucide-react";
import type { Metadata } from "next";
import { PageHeading, ResourceLink } from "@/components/ui";
export const metadata: Metadata = {
  title: "Getting Started & Guides",
  alternates: { canonical: "/guides/" },
};
export default function GuidesPage() {
  return (
    <>
      <PageHeading
        eyebrow="A LITTLE KNOW-HOW GOES A LONG WAY"
        title="Start with"
        accent="confidence"
      >
        <p>Understand Verge, choose a wallet, and make your first move.</p>
      </PageHeading>
      <div className="container section">
        <div className="developer-grid">
          <ResourceLink
            title="An introduction to Verge"
            description="Get to know the project and its purpose."
            href="/guides/introduction"
            icon={<Compass size={25} />}
          />
          <ResourceLink
            title="Getting started"
            description="The first steps to using Verge Currency."
            href="/guides/getting-started"
            icon={<BookOpen size={25} />}
          />
          <ResourceLink
            title="Choose a wallet"
            description="Explore official desktop and mobile wallets."
            href="/wallets"
            icon={<Wallet size={25} />}
          />
          <ResourceLink
            title="How to get Verge"
            description="Learn about finding and acquiring XVG."
            href="/guides/how-to-buy-verge"
            icon={<ShoppingBag size={25} />}
          />
          <ResourceLink
            title="Wallet questions"
            description="Find answers about backups, transfers and setup."
            href="/faq/wallets"
            icon={<ShieldCheck size={25} />}
          />
          <ResourceLink
            title="Frequently asked questions"
            description="Go deeper into Verge and the technology."
            href="/faq"
            icon={<BookOpen size={25} />}
          />
        </div>
      </div>
    </>
  );
}
