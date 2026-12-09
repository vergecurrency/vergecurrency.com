import { Code2, CreditCard, ExternalLink, HeartHandshake } from "lucide-react";
import type { Metadata } from "next";
import { LogoImage } from "@/components/logo-image";
import {
  External,
  PageHeading,
  ResourceLink,
  SectionHeading,
} from "@/components/ui";
import { partners } from "@/lib/data";
export const metadata: Metadata = {
  title: "Verge for Business",
  description:
    "Explore Verge payment integrations and the partners supporting everyday adoption.",
  alternates: { canonical: "/business/" },
};
export default function BusinessPage() {
  return (
    <>
      <PageHeading
        eyebrow="REAL-WORLD CURRENCY. REAL-WORLD BUSINESS."
        title="Open your doors"
        accent="to Verge"
      >
        <p>
          Bring XVG into your checkout.
          <br />
          Explore integrations, payment services and a connected ecosystem.
        </p>
      </PageHeading>
      <div className="container">
        <section className="section">
          <SectionHeading
            eyebrow="MAKE A CONNECTION"
            title="A place in your checkout"
          />
          <div className="resource-grid">
            <ResourceLink
              title="NOWPayments"
              description="Explore XVG payment gateway integrations."
              href="https://nowpayments.io/"
              icon={<CreditCard size={25} />}
            />
            <ResourceLink
              title="MyCryptoCheckout"
              description="Crypto checkout for your online business."
              href="https://mycryptocheckout.com/?ref=156"
              icon={<HeartHandshake size={25} />}
            />
            <ResourceLink
              title="Build your integration"
              description="Start with open-source merchant resources."
              href="/developers/verge-vendor-integration"
              icon={<Code2 size={25} />}
            />
          </div>
          <p className="section-note">
            Provider requirements, fees and availability differ. Review each
            service before integrating.
          </p>
        </section>
        <section className="section" id="partners">
          <SectionHeading
            eyebrow="ON A MISSION FOR MASS ADOPTION"
            title="Supported by an open ecosystem"
          />
          <div className="business-partners">
            {partners.map((partner) => (
              <External
                key={partner.name}
                href={partner.href}
                className="partner-tile"
              >
                <LogoImage src={partner.image} name={partner.name} />
                <span>
                  {partner.name}
                  <ExternalLink size={14} />
                </span>
              </External>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
