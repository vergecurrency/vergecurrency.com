import type { Metadata } from "next";
import { PageHeading } from "@/components/ui";
import { WalletDirectory } from "@/components/wallet-directory";
export const metadata: Metadata = {
  title: "Wallets",
  description:
    "Official Verge wallets for iOS, Android, Windows, macOS and Linux. Your keys, your currency.",
  alternates: { canonical: "/wallets/" },
};
export default function WalletsPage() {
  return (
    <>
      <PageHeading
        eyebrow="YOUR KEYS. YOUR CURRENCY."
        title="A wallet for"
        accent="your world"
      >
        <p>
          Desktop to mobile. Full node to lightweight.
          <br />
          Find your way to send, receive and hold Verge.
        </p>
      </PageHeading>
      <WalletDirectory />
    </>
  );
}
