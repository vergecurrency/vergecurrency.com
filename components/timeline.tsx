"use client";
import { CalendarDays, ChevronDown, ExternalLink, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { milestones } from "@/lib/data";
import { EmptyState, External } from "./ui";

export function Timeline() {
  const [year, setYear] = useState("all");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(24);
  const entries = [...milestones].reverse();
  const years = [
    ...new Set(
      entries
        .map((item) => item.doneDate?.match(/\d{4}/)?.[0])
        .filter((value): value is string => Boolean(value)),
    ),
  ]
    .sort()
    .reverse();
  const filtered = useMemo(
    () =>
      entries.filter(
        (item) =>
          (year === "all" || item.doneDate?.includes(year)) &&
          `${item.title} ${item.description}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [entries, year, query],
  );
  return (
    <div className="container timeline-page">
      <div className="filter-toolbar">
        <label className="search-control">
          <Search size={18} />
          <input
            type="search"
            aria-label="Search milestones"
            placeholder="Search the story of Verge..."
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setVisible(24);
            }}
          />
        </label>
        <label className="select-control">
          <CalendarDays size={16} />
          <span className="sr-only">Milestone year</span>
          <select
            aria-label="Milestone year"
            value={year}
            onChange={(event) => {
              setYear(event.target.value);
              setVisible(24);
            }}
          >
            <option value="all">All years</option>
            {years.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <ChevronDown size={14} />
        </label>
      </div>
      <div className="directory-result-row">
        <span className="result-count" aria-live="polite">
          {filtered.length} milestones
        </span>
        <span className="mono-label">A COMMUNITY IN MOTION</span>
      </div>
      {filtered.length ? (
        <ol className="timeline">
          {filtered.slice(0, visible).map((item) => (
            <li key={item.id} className="timeline-entry">
              <div className="timeline-date">
                <span className="timeline-dot" />
                <time>{item.doneDate || "In progress"}</time>
              </div>
              <div className="timeline-content">
                <span
                  className={`release-tag ${!item.done ? "release-tag-pink" : ""}`}
                >
                  {item.done ? "COMPLETED" : "IN PROGRESS"}
                </span>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                {(item.infoUrl || item.guide) && (
                  <div className="timeline-links">
                    {item.infoUrl && (
                      <External href={item.infoUrl} className="text-link">
                        {item.infoLabel || "More information"}
                        <ExternalLink size={14} />
                      </External>
                    )}
                    {item.guide && (
                      <Link className="text-link" href={item.guide.href}>
                        {item.guide.label}
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <EmptyState title="No milestones found">
          Try another year or a different search.
        </EmptyState>
      )}
      {filtered.length > visible && (
        <div className="load-more">
          <button
            type="button"
            className="button button-outline"
            onClick={() => setVisible(visible + 24)}
          >
            More from our story
          </button>
        </div>
      )}
    </div>
  );
}
