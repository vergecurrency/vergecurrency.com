"use client";
import { ExternalLink, LockKeyhole, Repeat2 } from "lucide-react";
import { useState } from "react";
import { External } from "./ui";
export function ExchangeWidget({
  variant = "preview",
}: {
  variant?: "preview" | "inline";
}) {
  const [loaded, setLoaded] = useState(false);
  const inline = variant === "inline";
  return (
    <div className="exchange-widget">
      <div className="widget-heading">
        <span>
          <Repeat2 size={18} />
          Exchange with StealthEX
        </span>
        <LockKeyhole size={16} />
      </div>
      {inline || loaded ? (
        <iframe
          title="StealthEX cryptocurrency exchange"
          src="https://stealthex.io/widget/1c5c64de-0ac0-4b79-a393-e447de460c42"
          className="stealthex-frame"
          allow="clipboard-write"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div className="widget-placeholder">
          <div className="swap-illustration">
            <span>BTC</span>
            <Repeat2 size={24} />
            <span>XVG</span>
          </div>
          <h3>Your next move starts here.</h3>
          <p>Swap crypto for XVG with StealthEX.</p>
          <button
            type="button"
            className="button button-primary"
            onClick={() => setLoaded(true)}
          >
            <Repeat2 size={18} />
            Open exchange
          </button>
        </div>
      )}
      {!inline && (
        <div className="widget-footer">
          <p>Rates, fees and availability are provided by StealthEX.</p>
          <External href="https://stealthex.io/?ref=Q0knMA2BpI">
            Open on StealthEX <ExternalLink size={13} />
          </External>
        </div>
      )}
    </div>
  );
}
