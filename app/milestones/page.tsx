import type { Metadata } from "next";
import { Timeline } from "@/components/timeline";
import { PageHeading } from "@/components/ui";
export const metadata: Metadata = {
  title: "Milestones",
  description:
    "The complete history of Verge Currency: releases, integrations, partnerships and community achievements.",
  alternates: { canonical: "/milestones/" },
};
export default function MilestonesPage() {
  return (
    <>
      <PageHeading
        eyebrow="INDEPENDENT SINCE 2014"
        title="A story still"
        accent="being written"
      >
        <p>
          Every release. Every connection. Every step forward.
          <br />
          This is what a community can build.
        </p>
      </PageHeading>
      <Timeline />
    </>
  );
}
