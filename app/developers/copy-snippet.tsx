"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopySnippet({ label, code }: { label: string; code: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <button
        type="button"
        className="dev-copy"
        aria-label={`Copy ${label}`}
        title={status === "copied" ? "Copied" : "Copy to clipboard"}
        onClick={copy}
      >
        {status === "copied" ? <Check size={16} /> : <Copy size={16} />}
      </button>
      <span
        role="status"
        className={status === "error" ? "dev-copy-error" : "sr-only"}
      >
        {status === "copied" && "Copied to clipboard"}
        {status === "error" &&
          "Could not copy. Select and copy the text manually."}
      </span>
    </>
  );
}
