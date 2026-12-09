"use client";
import { ChevronDown, ExternalLink, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import {
  asset,
  exchanges,
  type Listing,
  vendorCategories,
  vendors,
} from "@/lib/data";
import { LogoImage } from "./logo-image";
import { EmptyState, External } from "./ui";

export function ListingDirectory({ kind }: { kind: "exchanges" | "vendors" }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const [visible, setVisible] = useState(24);
  const isVendors = kind === "vendors";
  const source = isVendors ? vendors : exchanges;
  const filtered = useMemo(() => {
    let result = source.filter((item) =>
      `${item.title} ${item.link}`.toLowerCase().includes(query.toLowerCase()),
    );
    if (isVendors && category !== "all")
      result = result.filter(
        (item) =>
          "categories" in item &&
          (item.categories as Record<string, boolean>)[category],
      );
    if (sort === "name")
      result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    return result;
  }, [source, isVendors, query, category, sort]);
  const reset = () => {
    setQuery("");
    setCategory("all");
    setSort("featured");
    setVisible(24);
  };
  return (
    <div className="listing-directory">
      {isVendors && (
        <fieldset className="category-filter" aria-label="Vendor category">
          <button
            type="button"
            aria-pressed={category === "all"}
            onClick={() => {
              setCategory("all");
              setVisible(24);
            }}
          >
            All vendors
          </button>
          {vendorCategories.map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={category === item.key}
              onClick={() => {
                setCategory(item.key);
                setVisible(24);
              }}
            >
              {item.label}
            </button>
          ))}
        </fieldset>
      )}
      <div className="filter-toolbar">
        <label className="search-control">
          <Search size={18} />
          <input
            type="search"
            aria-label={isVendors ? "Search vendors" : "Search exchanges"}
            placeholder={
              isVendors ? "Find a business..." : "Find an exchange..."
            }
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setVisible(24);
            }}
          />
        </label>
        <label className="select-control">
          <span className="sr-only">Sort listings</span>
          <select
            aria-label="Sort listings"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="name">Name A–Z</option>
          </select>
          <ChevronDown size={15} />
        </label>
      </div>
      <div className="directory-result-row">
        <span className="result-count" aria-live="polite">
          {filtered.length} {kind}
        </span>
        {(query || category !== "all") && (
          <button type="button" className="clear-filters" onClick={reset}>
            <X size={13} />
            Clear filters
          </button>
        )}
      </div>
      {filtered.length ? (
        <div className="listing-grid">
          {filtered.slice(0, visible).map((item: Listing) => (
            <External key={item.title} href={item.url} className="listing-card">
              <LogoImage src={asset(item.img)} name={item.title} />
              <div>
                <h3>{item.title}</h3>
                <p>{item.link.replace(/^h(?=nonkyc)/, "")}</p>
              </div>
              <ExternalLink size={15} />
            </External>
          ))}
        </div>
      ) : (
        <EmptyState
          title={isVendors ? "No businesses found" : "No exchanges found"}
        >
          Try another search or clear the current filters.
        </EmptyState>
      )}
      {filtered.length > visible && (
        <div className="load-more">
          <button
            type="button"
            className="button button-outline"
            onClick={() => setVisible(visible + 24)}
          >
            Show more {kind}
          </button>
          <span className="result-count">
            {Math.min(visible, filtered.length)} of {filtered.length}
          </span>
        </div>
      )}
    </div>
  );
}
