import exchangesSource from "@/lists/exchanges.json";
import mentionsSource from "@/lists/mentions.json";
import milestonesSource from "@/lists/milestones.json";
import teamSource from "@/lists/team.json";
import vendorsSource from "@/lists/vendors.json";
import walletsSource from "@/lists/wallets.json";

export type WalletRecord = {
  name: string;
  description: string;
  url: string;
  os: string;
  available: boolean;
  staking?: boolean;
  url2?: string;
  url3?: string;
  availableinstructions?: boolean;
  availablesource?: boolean;
};
export type Listing = { title: string; img: string; link: string; url: string };
export type Vendor = Listing & { categories: Record<string, boolean> };
export type Milestone = {
  id: string;
  title: string;
  description: string;
  done?: boolean;
  doneDate?: string;
  progress?: number;
  infoUrl?: string;
  infoLabel?: string;
  guide?: { href: string; label: string };
};
export const wallets = walletsSource.wallets.filter(
  (wallet) => wallet.os !== "all",
) as WalletRecord[];
export const exchanges = exchangesSource.exchanges.filter(
  (exchange) => !/letsexchange|bitmart/i.test(exchange.title),
) as Listing[];
export const vendors = vendorsSource.vendors as unknown as Vendor[];
export const milestones = milestonesSource.milestones as Milestone[];
export const latestMilestones = [...milestones]
  .filter((item) => item.done)
  .reverse();
export const mentions = mentionsSource.mentions;
export const team = teamSource;
export { asset } from "./assets";
export const vendorCategories = [
  { key: "retail", label: "Retail" },
  { key: "foodAndBev", label: "Food & drink" },
  { key: "service", label: "Services" },
  { key: "entertainment", label: "Entertainment" },
  { key: "travel", label: "Travel" },
  { key: "education", label: "Education" },
];
export const partners = [
  {
    name: "Unstoppable Domains",
    image: "/static/img/partners/unstoppable.png",
    href: "https://www.unstoppabledomains.com/?ref=verge",
  },
  {
    name: "ChangeNOW",
    image: "/static/img/partners/changenow.png",
    href: "https://changenow.io/",
  },
  {
    name: "Guarda Wallet",
    image: "/static/img/wallets/3rdparty/guarda.png",
    href: "https://guarda.com/app/?refId=c068175d",
  },
  {
    name: "NOWPayments",
    image: "/static/img/partners/nowpayments.png",
    href: "https://nowpayments.io/",
  },
  {
    name: "NOWNodes",
    image: "/static/img/partners/nownodes.svg",
    href: "https://nownodes.io/",
  },
  {
    name: "Travala",
    image: "/static/img/vendors/latest/travala.png",
    href: "https://www.travala.com/?ref=vergecurrency",
  },
  {
    name: "Voice Life",
    image: "/static/img/partners/voicelife.png",
    href: "https://voicelife.io",
  },
  {
    name: "Manny Pacquiao Foundation",
    image: "/static/img/vendors/latest/pacfoundation.png",
    href: "https://pacquiaofoundation.org/",
  },
  {
    name: "7b",
    image: "/static/img/vendors/latest/7b.svg",
    href: "https://sevenb.io/",
  },
  {
    name: "CoinRabbit",
    image: "/static/img/vendors/latest/coinrabbit.png",
    href: "https://coinrabbit.io/?referral=xuCIknglSA",
  },
];
export const communityLinks = [
  {
    name: "X",
    caption: "The latest from Verge",
    href: "https://x.com/vergecurrency",
    image: "/static/img/icons/twitter.svg",
  },
  {
    name: "Discord",
    caption: "Find your people",
    href: "https://discord.gg/vergecurrency",
    image: "/static/img/find-us/discord.png",
  },
  {
    name: "Telegram",
    caption: "Join the conversation",
    href: "https://t.me/officialxvg",
    image: "/static/img/find-us/telegram.png",
  },
  {
    name: "GitHub",
    caption: "Build in the open",
    href: "https://github.com/vergecurrency",
    image: "/static/img/icons/github.svg",
  },
  {
    name: "Reddit",
    caption: "The community forum",
    href: "https://www.reddit.com/r/vergecurrency/",
    image: "/static/img/find-us/reddit.png",
  },
  {
    name: "YouTube",
    caption: "Watch and discover",
    href: "https://www.youtube.com/vergecurrencyofficial",
    image: "/static/img/icons/youtube.svg",
  },
  {
    name: "Bluesky",
    caption: "Verge updates on Bluesky",
    href: "https://bsky.app/profile/vergecurrency.com",
    image: "/static/img/icons/bluesky.svg",
  },
  {
    name: "Twitch",
    caption: "Live streams from Verge Founder, Sunerok",
    href: "https://www.twitch.tv/sunerok",
    image: "/static/img/icons/twitch.svg",
  },
];
