"use client";
import { useState } from "react";
import { asset, hasAsset } from "@/lib/assets";
export function LogoImage({
  src,
  name,
  className = "",
}: {
  src: string;
  name: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(!hasAsset(src));
  return (
    <span className={`logo-image ${className}`}>
      {failed ? (
        <span className="logo-fallback" role="img" aria-label={name}>
          {name
            .split(/\s+/)
            .map((word) => word[0])
            .slice(0, 2)
            .join("")}
        </span>
      ) : (
        <img
          src={asset(src)}
          alt={name}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
