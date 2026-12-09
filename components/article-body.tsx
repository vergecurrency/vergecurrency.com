"use client";
import type { Article } from "@/lib/articles";
import { useLocale } from "./providers";
export function ArticleBody({ article }: { article: Article }) {
  const { language } = useLocale();
  return (
    <div
      className="article-body"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: Every locale is sanitized in lib/articles.ts before crossing the server boundary.
      dangerouslySetInnerHTML={{
        __html: article.localizedHtml[language] || article.html,
      }}
    />
  );
}
