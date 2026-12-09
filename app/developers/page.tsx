import {
  BookOpen,
  Code2,
  HeartHandshake,
  Layers3,
  Network,
  Terminal,
} from "lucide-react";
import type { Metadata } from "next";
import {
  External,
  PageHeading,
  ResourceLink,
  SectionHeading,
} from "@/components/ui";
export const metadata: Metadata = {
  title: "Developers",
  description:
    "Build on Verge with open-source node software, client libraries, explorers and integration guides.",
  alternates: { canonical: "/developers/" },
};
export default function DevelopersPage() {
  return (
    <>
      <PageHeading
        eyebrow="CODE IS AN OPEN INVITATION"
        title="Build something"
        accent="independent"
      >
        <p>
          Open-source infrastructure. Real-world possibilities.
          <br />
          Everything starts with an idea and a first commit.
        </p>
      </PageHeading>
      <div className="container">
        <section className="section">
          <SectionHeading
            eyebrow="THE BUILDING BLOCKS"
            title="Start at the source"
          />
          <div className="developer-grid">
            <ResourceLink
              title="Verge Core"
              description="The full node, wallet and JSON-RPC interface."
              href="https://github.com/vergecurrency/verge"
              icon={<Code2 size={25} />}
            />
            <ResourceLink
              title="Verge Mempool"
              description="Open-source block explorer and API."
              href="https://github.com/vergecurrency/verge-mempool"
              icon={<Network size={25} />}
            />
            <ResourceLink
              title="Electrum infrastructure"
              description="Discover Verge indexing and wallet backends."
              href="https://github.com/orgs/vergecurrency/repositories?q=elect"
              icon={<Layers3 size={25} />}
            />
            <ResourceLink
              title="Node.js client"
              description="Connect JavaScript applications to Verge."
              href="https://github.com/vergecurrency/nodejs-verge"
              icon={<Terminal size={25} />}
            />
            <ResourceLink
              title="Python client"
              description="Explore the Verge Python client library."
              href="https://github.com/vergecurrency/verge-python3"
              icon={<Code2 size={25} />}
            />
            <ResourceLink
              title="Docker"
              description="Run Verge infrastructure in containers."
              href="https://github.com/vergecurrency/Docker-Verge-Daemon"
              icon={<Layers3 size={25} />}
            />
          </div>
        </section>
        <section className="section developer-guides">
          <SectionHeading
            eyebrow="FROM IDEAS TO INTEGRATIONS"
            title="Find your starting point"
          />
          <div className="resource-grid">
            <ResourceLink
              title="Wallet setup"
              description="Start with the wallet and node guides."
              href="/developers/wallet-setup-instructions"
              icon={<BookOpen size={24} />}
            />
            <ResourceLink
              title="Accept Verge"
              description="Explore merchant integration resources."
              href="/developers/verge-vendor-integration"
              icon={<HeartHandshake size={24} />}
            />
            <ResourceLink
              title="More repositories"
              description="Discover the wider Verge ecosystem."
              href="https://github.com/orgs/vergecurrency/repositories"
              icon={<Code2 size={24} />}
            />
          </div>
        </section>
        <div className="security-note">
          <Code2 size={25} />
          <div>
            <h3>Good software is a team effort.</h3>
            <p>
              Report issues, improve documentation, review changes or contribute
              a patch. All work happens in the open.
            </p>
            <External href="https://github.com/vergecurrency/verge/blob/master/CONTRIBUTING.md">
              Read the contribution guide
            </External>
          </div>
        </div>
      </div>
    </>
  );
}
