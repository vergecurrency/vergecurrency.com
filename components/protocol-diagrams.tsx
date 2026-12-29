"use client";

import {
  ArrowRight,
  CheckCheck,
  Coins,
  Droplets,
  Fingerprint,
  KeyRound,
  Layers3,
  LockKeyhole,
  Network,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { External } from "./ui";

const number = new Intl.NumberFormat("en-US");
const schedules = {
  mainnet: {
    name: "Mainnet",
    bond: "9,759,120",
    last: "9,779,999",
    pos: "9,780,000",
    prefix: "vergeqx1",
    explorer: "https://mempool.vergecurrency.com",
    faucet: null,
  },
  testnet: {
    name: "Public testnet",
    bond: "1",
    last: "4,999",
    pos: "5,000",
    prefix: "vergeqxtest1",
    explorer: "https://testnet.vergecurrency.com",
    faucet: "https://faucet.testnet.vergecurrency.com",
  },
};

export function ActivationDiagram() {
  const [network, setNetwork] = useState<keyof typeof schedules>("mainnet");
  const schedule = schedules[network];
  return (
    <figure className="activation-diagram">
      <div className="diagram-topline">
        <figcaption>THE CONSENSUS BOUNDARY</figcaption>
        <fieldset className="segmented-control" aria-label="Activation network">
          {Object.entries(schedules).map(([key, value]) => (
            <button
              key={key}
              type="button"
              aria-pressed={network === key}
              onClick={() => setNetwork(key as keyof typeof schedules)}
            >
              {value.name}
            </button>
          ))}
        </fieldset>
      </div>
      <div className="activation-track" aria-live="polite">
        <div className="activation-phase">
          <span className="phase-number">01 / PREPARE</span>
          <h3>
            <span className="pq-highlight">Post-Quantum</span> payments + bonds
          </h3>
          <strong>{schedule.bond}</strong>
          <p>
            <a className="text-link" href="#stealthpq">
              StealthPQ
            </a>{" "}
            and native <span className="pq-highlight">Post-Quantum</span>{" "}
            payments become available. Bond rules begin while proof of work
            continues.
          </p>
        </div>
        <ArrowRight className="phase-arrow" aria-hidden="true" size={22} />
        <div className="activation-phase">
          <span className="phase-number">02 / LAST POW BLOCK</span>
          <h3>The mining boundary</h3>
          <strong>{schedule.last}</strong>
          <p>The final block that can be secured by proof of work.</p>
        </div>
        <ArrowRight className="phase-arrow" aria-hidden="true" size={22} />
        <div className="activation-phase activation-phase-pq">
          <span className="phase-number">
            03 / <span className="pq-highlight">Post-Quantum PoS</span>
          </span>
          <h3>Stake takes over</h3>
          <strong>{schedule.pos}</strong>
          <p>
            Every new block requires public eligibility and hybrid
            authentication.
          </p>
        </div>
      </div>
      <div className="activation-actions">
        <External
          href={schedule.explorer}
          className="button button-outline button-small"
          label={`${schedule.name} explorer (opens in a new tab)`}
        >
          <Network size={16} />
          {network === "mainnet" ? "Mainnet explorer" : "Testnet explorer"}
        </External>
        {schedule.faucet && (
          <External
            href={schedule.faucet}
            className="button button-primary button-small"
            label="Public testnet faucet (opens in a new tab)"
          >
            <Droplets size={16} />
            Faucet
          </External>
        )}
      </div>
      <p className="diagram-note">
        Configured {schedule.name.toLowerCase()} heights in the Core
        specification, not a live activation status. The switch is determined by
        block height, not the release date.
      </p>
    </figure>
  );
}

export function StakeShareDiagram() {
  const [own, setOwn] = useState(10_000);
  const [others, setOthers] = useState(90_000);
  const share = (own / (own + others)) * 100;
  return (
    <figure className="stake-share-diagram">
      <figcaption>SELECTION WEIGHT / ILLUSTRATIVE ELIGIBLE STAKE</figcaption>
      <div className="stake-controls">
        <label>
          <span>
            Your eligible bond <output>{number.format(own)} XVG</output>
          </span>
          <input
            aria-label="Your eligible bond"
            type="range"
            min="1000"
            max="100000"
            step="1000"
            value={own}
            onChange={(event) => setOwn(Number(event.target.value))}
          />
        </label>
        <label>
          <span>
            Other eligible stake <output>{number.format(others)} XVG</output>
          </span>
          <input
            aria-label="Other eligible stake"
            type="range"
            min="1000"
            max="1000000"
            step="1000"
            value={others}
            onChange={(event) => setOthers(Number(event.target.value))}
          />
        </label>
      </div>
      <div
        className="stake-share-bar"
        role="img"
        aria-label={`Your eligible value represents ${share.toFixed(1)} percent of total eligible stake`}
      >
        <span style={{ width: `${share}%` }} />
        <span style={{ width: `${100 - share}%` }} />
      </div>
      <div className="stake-share-legend">
        <span>
          <i />
          Your eligible value
        </span>
        <span>
          <i />
          Other eligible value
        </span>
        <output aria-live="polite">
          {share.toFixed(1)}% <small>expected selection share</small>
        </output>
      </div>
      <p className="diagram-note">
        An explanation of proportional selection, not live network data or an
        earnings forecast. Actual slot selection is deterministic from the
        authenticated snapshot and epoch seed. Splitting a balance does not
        multiply its expected weight.
      </p>
    </figure>
  );
}

export function BondLifecycle() {
  const steps = [
    { icon: Coins, name: "Bond", detail: "At least 1,000 XVG" },
    { icon: Layers3, name: "Mature", detail: "720 confirmations" },
    { icon: Network, name: "Snapshot", detail: "2-epoch delay" },
    { icon: Fingerprint, name: "Select", detail: "One weighted winner" },
    { icon: ShieldCheck, name: "Sign + vote", detail: "Schnorr AND ML-DSA" },
  ];
  return (
    <figure className="protocol-flow">
      <figcaption>FROM OWNED COINS TO ELIGIBLE STAKE</figcaption>
      <ol>
        {steps.map((step, index) => (
          <li key={step.name}>
            <span className="flow-icon">
              <step.icon size={24} />
            </span>
            <strong>{step.name}</strong>
            <small>{step.detail}</small>
            {index < steps.length - 1 && (
              <ArrowRight className="flow-arrow" size={19} aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function HybridSignatureDiagram() {
  return (
    <figure className="hybrid-diagram">
      <figcaption>BLOCKS + CHECKPOINT VOTES / BOTH MUST PASS</figcaption>
      <div className="hybrid-branches">
        <div>
          <KeyRound size={23} />
          <strong>Schnorr</strong>
          <small>Classical signature</small>
        </div>
        <span className="hybrid-and">AND</span>
        <div>
          <Fingerprint size={23} />
          <strong>ML-DSA-44</strong>
          <small>
            <span className="pq-highlight">Post-Quantum</span> signature
          </small>
        </div>
      </div>
      <div className="hybrid-join" />
      <div className="hybrid-result">
        <CheckCheck size={22} />
        <span>
          <strong>One key-bound transcript</strong>
          <small>Network + purpose + both public keys + message digest</small>
        </span>
      </div>
    </figure>
  );
}

export function AddressDiagram() {
  return (
    <figure className="address-diagram">
      <figcaption>
        A SINGLE-KEY <span className="pq-highlight">Post-Quantum</span> COIN
        DESTINATION
      </figcaption>
      <ol>
        <li>
          <KeyRound size={22} />
          <strong>Independent ML-DSA key</strong>
          <small>Saved in the wallet</small>
        </li>
        <li>
          <Fingerprint size={22} />
          <strong>256-bit key ID</strong>
          <small>Domain-separated commitment</small>
        </li>
        <li>
          <ShieldCheck size={22} />
          <strong>Bech32m encoding</strong>
          <small>Network prefix + key ID + checksum</small>
        </li>
      </ol>
      <div className="address-prefixes">
        <span>
          MAINNET<code>vergeqx1...</code>
        </span>
        <span>
          TESTNET<code>vergeqxtest1...</code>
        </span>
        <span>
          REGTEST<code>vergeqxreg1...</code>
        </span>
      </div>
      <p className="diagram-note">
        Prefixes shown, not usable addresses. These are native{" "}
        <span className="pq-highlight">Post-Quantum</span> destinations, not
        SegWit addresses. Coin spending uses ML-DSA-44 without a classical
        fallback.
      </p>
    </figure>
  );
}

export function MessagingDiagram() {
  return (
    <figure className="messaging-diagram">
      <figcaption>
        <span className="pq-highlight">Post-Quantum SMSG</span> / HYBRID KEY
        ESTABLISHMENT, ENCRYPTED OFF-CHAIN
      </figcaption>
      <div className="message-identity">
        <Fingerprint size={23} />
        <span>
          <strong>
            Recipient chatkey <code>QXchat1...</code>
          </strong>
          <small>Pinned identity bundle, separate from a coin address</small>
        </span>
      </div>
      <div className="message-key-inputs">
        <div>
          <strong>ML-KEM-768</strong>
          <small>Fresh encapsulated secret</small>
        </div>
        <span>+</span>
        <div>
          <strong>Ephemeral ECDH</strong>
          <small>Fresh secp256k1 secret</small>
        </div>
      </div>
      <div className="message-key-derive">
        <span className="vertical-connector" />
        <strong>HKDF-SHA256</strong>
        <small>Both secrets + authenticated envelope context</small>
        <span className="vertical-connector" />
      </div>
      <div className="message-encrypted">
        <LockKeyhole size={27} />
        <span>
          <strong>AES-256-GCM</strong>
          <small>Encrypted message + authentication tag</small>
        </span>
        <span className="offchain-tag">OFF-CHAIN</span>
      </div>
      <div className="message-payment">
        <Coins size={20} />
        <span>
          <strong>Confirmed funding transaction</strong>
          <small>
            Public on-chain payment authorizes relay; it does not contain the
            message body.
          </small>
        </span>
      </div>
    </figure>
  );
}
