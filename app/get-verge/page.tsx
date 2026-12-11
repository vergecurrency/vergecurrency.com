import { Globe2, Repeat2, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { ExchangeWidget } from "@/components/exchange-widget";
import { ListingDirectory } from "@/components/listing-directory";
import { External, PageHeading, SectionHeading } from "@/components/ui";
export const metadata: Metadata = {
  title: "Get Verge",
  description:
    "Find XVG on cryptocurrency exchanges or use the StealthEX exchange widget.",
  alternates: { canonical: "/get-verge/" },
};
export default function GetVergePage() {
  return (
    <>
      <PageHeading eyebrow="YOUR NEXT MOVE" title="Get into" accent="Verge">
        <p>
          Find XVG on exchanges around the world.
          <br />
          Choose the service that works for you.
        </p>
      </PageHeading>
      <div className="container">
        <section className="trade-section trade-page">
          <div className="trade-copy">
            <p className="eyebrow">ONE MORE WAY IN</p>
            <h2>
              From your crypto.
              <br />
              <span className="text-cyan">To your Verge.</span>
            </h2>
            <p>
              Swap from crypto you already hold with StealthEX, or explore the
              exchanges below.
            </p>
            <div className="trade-benefits">
              <span>
                <Globe2 size={18} />
                Across the ecosystem
              </span>
              <span>
                <Repeat2 size={18} />
                Crypto-to-crypto swaps
              </span>
              <span>
                <ShieldCheck size={18} />
                Choose your own provider
              </span>
            </div>
          </div>
          <ExchangeWidget variant="inline" />
        </section>
        <section className="section">
          <SectionHeading
            eyebrow="FIND YOUR ON-RAMP"
            title="The exchange directory"
          />
          <ListingDirectory kind="exchanges" />
          <div className="disclaimer">
            <ShieldCheck size={20} />
            <p>
              Listings are informational, not endorsements or investment advice.
              Availability, identity requirements and fees vary by provider and
              region. Verify the destination and terms before transacting.{" "}
              <External href="https://coinmarketcap.com/currencies/verge/">
                View XVG market information.
              </External>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
