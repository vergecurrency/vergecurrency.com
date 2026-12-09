import { Download, ExternalLink, Sparkles } from "lucide-react";
import Link from "next/link";

export function External({
  href,
  children,
  className = "",
  label,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      {children}
    </a>
  );
}
export function PageHeading({
  eyebrow,
  title,
  children,
  accent,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  accent?: string;
}) {
  return (
    <div className="page-heading">
      <div className="container">
        <p className="eyebrow">
          <span />
          {eyebrow}
        </p>
        <h1>
          {title}
          {accent && <span className="text-cyan"> {accent}</span>}
          <span className="text-pink">.</span>
        </h1>
        {children && <div className="page-intro">{children}</div>}
      </div>
    </div>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  href,
  action,
}: {
  eyebrow: string;
  title: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>
          {title}
          <span className="text-pink">.</span>
        </h2>
      </div>
      {href && (
        <Link href={href} className="text-link">
          {action || "Explore"}
          <ExternalLink size={16} />
        </Link>
      )}
    </div>
  );
}
export function DownloadLink({
  href = "/wallets",
  children = "Get a wallet",
  className = "button button-primary",
}: {
  href?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={className}>
      <Download size={18} />
      {children}
    </Link>
  );
}
export function EmptyState({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="empty-state">
      <Sparkles size={28} />
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}
export function ResourceLink({
  href,
  title,
  description,
  icon,
}: {
  href: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  const content = (
    <>
      <span className="resource-icon">{icon}</span>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <ExternalLink size={18} className="resource-external" />
    </>
  );
  return href.startsWith("http") ? (
    <External href={href} className="resource-link">
      {content}
    </External>
  ) : (
    <Link href={href} className="resource-link">
      {content}
    </Link>
  );
}
