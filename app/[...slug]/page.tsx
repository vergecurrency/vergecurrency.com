import { BookOpen, Code2, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/article-body";
import { External, PageHeading } from "@/components/ui";
import { articleSection, articles, getArticle } from "@/lib/articles";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((page) => ({ slug: page.slug.split("/") }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getArticle(slug.join("/"));
  return {
    title: page?.title || "Discover Verge",
    alternates: { canonical: `/${slug.join("/")}/` },
  };
}
export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const path = slug.join("/");
  const article = getArticle(path);
  if (!article) notFound();
  const category = path.split("/")[0];
  const related = articles
    .filter(
      (page) =>
        page.slug !== path &&
        (page.slug.startsWith(`${category}/`) ||
          (["faq", "developers", "guides"].includes(category) &&
            page.slug === category)),
    )
    .slice(0, 8);
  return (
    <>
      <PageHeading eyebrow={articleSection(path)} title={article.title} />
      <div className="container article-layout">
        <aside className="article-navigation">
          <span className="mono-label">EXPLORE VERGE</span>
          <Link href="/about-us">About Verge</Link>
          <Link href="/blockchain-specs">Blockchain specs</Link>
          <Link href="/guides">Getting started</Link>
          <Link href="/faq">Frequently asked questions</Link>
          <Link href="/developers">Developer resources</Link>
          {related.length > 0 && (
            <>
              <hr />
              {related.map((page) => (
                <Link key={page.slug} href={`/${page.slug}`}>
                  {page.title}
                </Link>
              ))}
            </>
          )}
          <External
            href="https://github.com/vergecurrency"
            className="article-github"
          >
            <Code2 size={15} />
            Source code
            <ExternalLink size={12} />
          </External>
        </aside>
        <article className="article-content">
          <ArticleBody article={article} />
          {article.html.replace(/<[^>]+>/g, "").trim().length < 80 && (
            <div className="resource-grid">
              <Link href="/get-verge" className="button button-primary">
                Get Verge
              </Link>
              <Link href="/wallets" className="button button-outline">
                Explore wallets
              </Link>
            </div>
          )}
          <div className="article-help">
            <BookOpen size={20} />
            <span>Keep exploring.</span>
            <Link href="/faq">Questions & answers</Link>
            <Link href="/community">Join the community</Link>
          </div>
        </article>
      </div>
    </>
  );
}
