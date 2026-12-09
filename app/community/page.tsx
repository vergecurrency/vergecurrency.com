import {
  Code2,
  ExternalLink,
  Heart,
  HeartHandshake,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { LogoImage } from "@/components/logo-image";
import {
  External,
  PageHeading,
  ResourceLink,
  SectionHeading,
} from "@/components/ui";
import { communityLinks } from "@/lib/data";
export const metadata: Metadata = {
  title: "Community",
  description:
    "Join the independent community building Verge Currency. Connect, contribute, and make your mark.",
  alternates: { canonical: "/community/" },
};
export default function CommunityPage() {
  return (
    <>
      <PageHeading
        eyebrow="THERE IS NO VERGE WITHOUT YOU"
        title="Find your"
        accent="people"
      >
        <p>
          Different backgrounds. Shared possibilities.
          <br />
          An open community, building an open future.
        </p>
      </PageHeading>
      <div className="container">
        <div className="social-grid">
          {communityLinks.map((item) => (
            <External key={item.name} href={item.href} className="social-card">
              <LogoImage src={item.image} name={item.name} />
              <h2>{item.name}</h2>
              <p>{item.caption}</p>
              <ExternalLink size={18} />
            </External>
          ))}
        </div>
        <section className="section">
          <SectionHeading
            eyebrow="MAKE YOUR MARK"
            title="Everyone brings something"
          />
          <div className="resource-grid">
            <ResourceLink
              title="Build with us"
              description="Contribute code, documentation and ideas."
              href="https://github.com/vergecurrency"
              icon={<Code2 size={25} />}
            />
            <ResourceLink
              title="Bring Verge to business"
              description="Discover gateways and integrations."
              href="/business"
              icon={<HeartHandshake size={25} />}
            />
            <ResourceLink
              title="Support the project"
              description="Help keep community development moving."
              href="/donate"
              icon={<Heart size={25} />}
            />
          </div>
        </section>
        <div className="security-note">
          <Users size={25} />
          <div>
            <h3>Our people make the difference.</h3>
            <p>Meet the contributors helping Verge move forward.</p>
            <Link href="/verge-team" className="text-link">
              Meet the team <ExternalLink size={14} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
