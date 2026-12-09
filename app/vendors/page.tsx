import { HeartHandshake } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ListingDirectory } from "@/components/listing-directory";
import { PageHeading } from "@/components/ui";
export const metadata: Metadata = {
  title: "Spend Verge",
  description: "Discover businesses and services that accept Verge Currency.",
  alternates: { canonical: "/vendors/" },
};
export default function VendorsPage() {
  return (
    <>
      <PageHeading
        eyebrow="REAL LIFE. REAL VERGE."
        title="More ways to"
        accent="spend"
      >
        <p>
          Independent businesses. Everyday possibilities.
          <br />
          Discover the people putting Verge to work.
        </p>
      </PageHeading>
      <div className="container directory-page">
        <ListingDirectory kind="vendors" />
        <section className="institutional-wallet">
          <div>
            <p className="eyebrow">BUILT FOR BUSINESS</p>
            <h2>Make Verge part of your world.</h2>
            <p>
              Explore payment gateways, integrations and developer resources.
            </p>
          </div>
          <Link href="/business" className="button button-outline">
            <HeartHandshake size={18} />
            Accept Verge
          </Link>
        </section>
      </div>
    </>
  );
}
