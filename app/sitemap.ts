import type { MetadataRoute } from "next";
import pages from "@/content/pages.json";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "blockchain-specs",
    "wallets",
    "get-verge",
    "vendors",
    "milestones",
    "community",
    "verge-team",
    "developers",
    "guides",
    "business",
    ...pages.pages.map((page) => page.slug),
  ];
  return [...new Set(paths)].map((slug) => ({
    url: `https://vergecurrency.com/${slug ? `${slug}/` : ""}`,
    changeFrequency: slug === "milestones" ? "weekly" : "monthly",
    priority: slug ? 0.7 : 1,
  }));
}
