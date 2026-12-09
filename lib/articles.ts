import sanitizeHtml from "sanitize-html";
import source from "@/content/pages.json";
import { asset } from "./assets";

export type Article = {
  slug: string;
  title: string;
  html: string;
  localizedHtml: Record<string, string>;
};
const sanitize = (html: string) =>
  sanitizeHtml(html, {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, "img", "iframe"],
    allowedAttributes: {
      a: ["href", "target", "rel", "title"],
      img: ["src", "alt", "width", "height", "loading"],
      iframe: ["src", "title", "allow", "allowfullscreen", "loading"],
      "*": ["lang", "dir"],
    },
    allowedSchemes: ["https", "http", "mailto"],
    allowedIframeHostnames: [
      "www.youtube.com",
      "www.youtube-nocookie.com",
      "player.vimeo.com",
    ],
    transformTags: {
      img: (tagName, attribs) => ({
        tagName,
        attribs: { ...attribs, src: asset(attribs.src || ""), loading: "lazy" },
      }),
      a: (tagName, attribs) => ({
        tagName,
        attribs: /^\/?key-tech\/?$/.test(attribs.href || "")
          ? { ...attribs, href: "/blockchain-specs/" }
          : /^https?:/.test(attribs.href || "")
            ? { ...attribs, target: "_blank", rel: "noopener noreferrer" }
            : attribs,
      }),
    },
  });
const titles: Record<string, string> = {
  faq: "Frequently asked questions",
  "faq/privacy": "Privacy & security",
  "faq/wallets": "Wallet questions",
  "faq/legal": "Legal information",
  "faq/mining": "Mining questions",
};
export const articles: Article[] = source.pages
  .filter((page) => !["developers", "guides", "business"].includes(page.slug))
  .map((page) => ({
    ...page,
    title: titles[page.slug] || page.title,
    html: sanitize(page.html),
    localizedHtml: Object.fromEntries(
      Object.entries(page.localizedHtml).map(([language, html]) => [
        language,
        sanitize(html as string),
      ]),
    ),
  }));
export const getArticle = (slug: string) =>
  articles.find((page) => page.slug === slug);
export const articleSection = (slug: string) =>
  slug.startsWith("faq")
    ? "Help & answers"
    : slug.startsWith("developers")
      ? "Build with Verge"
      : slug.startsWith("guides")
        ? "Getting started"
        : slug.startsWith("community")
          ? "Our community"
          : "Discover Verge";
