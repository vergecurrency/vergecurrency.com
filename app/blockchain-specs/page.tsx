import {
  ArrowUpRight,
  Blocks,
  BookOpen,
  CheckCheck,
  Code2,
  Coins,
  Cpu,
  ExternalLink,
  Fingerprint,
  HeartHandshake,
  KeyRound,
  LockKeyhole,
  Network,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ActivationDiagram,
  AddressDiagram,
  BondLifecycle,
  HybridSignatureDiagram,
  MessagingDiagram,
  StakeShareDiagram,
} from "@/components/protocol-diagrams";
import { ProtocolFormula } from "@/components/protocol-formula";
import { External, PageHeading } from "@/components/ui";
import "katex/dist/katex.min.css";
import "./specs.css";

export const metadata: Metadata = {
  title: "Blockchain specs",
  description:
    "From Scrypt and five-algorithm mining to fee-only issuance and VergeQX: explore Verge's Post-Quantum staking, payments, and secure messaging.",
  alternates: { canonical: "/blockchain-specs/" },
};
const core = "https://github.com/vergecurrency/verge/blob/master/README.md";
const consensus =
  "https://github.com/vergecurrency/verge/blob/master/doc/PQPoS-Consensus.md";
const stealthGuide =
  "https://github.com/vergecurrency/verge/blob/master/doc/pq-stealth-addresses.md";
const source =
  "https://github.com/vergecurrency/verge/blob/master/src/validation.cpp";

function Source({
  href,
  children = "Consensus specification",
}: {
  href: string;
  children?: React.ReactNode;
}) {
  return (
    <External href={href} className="protocol-source">
      <BookOpen size={14} />
      <span>{children}</span>
      <ArrowUpRight size={13} />
    </External>
  );
}

export default function BlockchainSpecsPage() {
  return (
    <div className="protocol-page">
      <PageHeading
        eyebrow="VERGEQX / VERGE CORE V27"
        title="Blockchain"
        accent="specs"
      >
        <p>
          One chain. A new era of security.
          <br /> From Scrypt mining to{" "}
          <span className="pq-highlight">Post-Quantum</span> staking, payments
          and messaging.
        </p>
      </PageHeading>
      <nav className="protocol-jump-nav" aria-label="Blockchain specifications">
        <div className="container">
          <a href="#evolution">Evolution</a>
          <a href="#parameters">Network parameters</a>
          <a href="#pqpos">
            <span className="pq-highlight">Post-Quantum PoS</span>
          </a>
          <a href="#pq-addresses">
            <span className="pq-highlight">Post-Quantum addresses</span>
          </a>
          <a href="#stealthpq">StealthPQ</a>
          <a href="#pqsmsg">
            <span className="pq-highlight">Post-Quantum SMSG</span>
          </a>
          <a href="#security">Security boundaries</a>
        </div>
      </nav>

      <section className="protocol-section" id="evolution">
        <div className="container">
          <div className="protocol-section-heading">
            <p className="eyebrow">01 / THE EVOLUTION</p>
            <h2>Built through change.</h2>
            <p>
              Verge's consensus has evolved. The transaction history remains
              part of the same chain.
            </p>
          </div>
          <ol className="evolution-track">
            <li>
              <span className="evolution-index">01</span>
              <Cpu size={25} />
              <p className="mono-label">2014 / THE BEGINNING</p>
              <h3>Scrypt proof of work</h3>
              <p>
                Launched as DogeCoinDark, the network began with Scrypt mining
                and open distribution. No premine. No ICO.
              </p>
            </li>
            <li>
              <span className="evolution-index">02</span>
              <Blocks size={25} />
              <p className="mono-label">THE MULTI-ALGORITHM ERA</p>
              <h3>Five ways to mine</h3>
              <p>
                Scrypt, X17, Lyra2REv2, Myr-Groestl and Blake2s broadened the
                mining ecosystem beyond a single proof-of-work algorithm.
              </p>
            </li>
            <li>
              <span className="evolution-index">03</span>
              <Coins size={25} />
              <p className="mono-label">FROM HEIGHT 7,200,001</p>
              <h3>Issuance completed</h3>
              <p>
                The mainnet subsidy schedule reaches zero. “Mined out” means no
                new block subsidy, not an end to transactions or block
                production. Compensation comes from fees.
              </p>
            </li>
            <li>
              <span className="evolution-index">04</span>
              <ShieldCheck size={25} />
              <p className="mono-label">VERGEQX / CORE V27</p>
              <h3>
                <span className="pq-highlight">Post-Quantum</span> proof of
                stake
              </h3>
              <p>
                At the configured activation height, eligible bonded value
                replaces mining. Blocks and votes need both classical and{" "}
                <span className="pq-highlight">Post-Quantum</span> signatures.
                No new XVG is minted.
              </p>
            </li>
          </ol>
          <div className="protocol-sources">
            <Source href="https://vergecurrency.com/static/blackpaper/verge-blackpaper-v5.0.pdf">
              Verge Blackpaper / historical design
            </Source>
            <Source href={`${source}#L1343`}>
              Core subsidy implementation
            </Source>
            <Source href={`${consensus}#activation`}>
              PoW-to-<span className="pq-highlight">Post-Quantum PoS</span>{" "}
              transition
            </Source>
          </div>
          <ActivationDiagram />
        </div>
      </section>

      <section className="protocol-section protocol-surface" id="parameters">
        <div className="container">
          <div className="protocol-section-heading">
            <p className="eyebrow">02 / THE NETWORK AT A GLANCE</p>
            <h2>Consensus, in numbers.</h2>
            <p>
              Configured <span className="pq-highlight">Post-Quantum PoS</span>{" "}
              parameters from Core's specification. These are protocol settings,
              not live telemetry or return estimates.
            </p>
          </div>
          <dl className="protocol-parameters">
            <div>
              <dt>Target slot</dt>
              <dd>
                30 <span>seconds</span>
              </dd>
            </div>
            <div>
              <dt>Epoch</dt>
              <dd>
                120 <span>slots</span>
              </dd>
            </div>
            <div>
              <dt>Minimum bond</dt>
              <dd>
                1,000 <span>XVG</span>
              </dd>
            </div>
            <div>
              <dt>Stake maturity</dt>
              <dd>
                720 <span>confirmations</span>
              </dd>
            </div>
            <div>
              <dt>Snapshot delay</dt>
              <dd>
                2 <span>epochs</span>
              </dd>
            </div>
            <div>
              <dt>Unbonding lock</dt>
              <dd>
                20,160 <span>accepted blocks</span>
              </dd>
            </div>
            <div>
              <dt>New block subsidy</dt>
              <dd>
                0 <span>XVG</span>
              </dd>
            </div>
            <div>
              <dt>PoS block size limit</dt>
              <dd>
                8 <span>million bytes</span>
              </dd>
            </div>
          </dl>
          <p className="protocol-footnote">
            An epoch is approximately one hour. Unbonding is at least seven days
            at one accepted block per 30-second slot, and longer when slots are
            empty. Fee income is variable; an empty block pays zero.
          </p>
          <Source href={`${consensus}#confirmed-parameters`}>
            Parameters and activation rules
          </Source>
        </div>
      </section>

      <section className="protocol-section" id="pqpos">
        <div className="container">
          <div className="protocol-section-heading">
            <p className="eyebrow">
              03 / <span className="pq-highlight">Post-Quantum PoS</span>
            </p>
            <h2>Value secures the next block.</h2>
            <p>
              Permissionless participation, public stake-weighted eligibility
              and hybrid authentication. No centrally approved validator list.
            </p>
          </div>
          <BondLifecycle />
          <div className="protocol-two-column">
            <div className="protocol-copy">
              <h3>Stake weight, not wallet count.</h3>
              <p>
                Eligible bonds are read from an authenticated, delayed stake
                snapshot. Each base unit carries equal selection weight. More
                coin age after maturity does not add weight, and splitting one
                balance into several bonds does not increase its aggregate
                expected share.
              </p>
              <p>
                For each slot, a domain-separated hash commits to the network,
                snapshot, epoch seed and slot. The accepted draw selects a
                ticket in the cumulative eligible-value range. Rejection
                sampling avoids modulo bias; producers cannot choose their own
                draw counter.
              </p>
              <ProtocolFormula
                expression={String.raw`P(i)=\frac{w_i}{W},\qquad W=\sum_j w_j`}
                caption="Expected selection share: eligible bond value divided by total eligible value. The actual schedule is deterministic for a fixed snapshot and seed."
              />
              <Source href={`${consensus}#public-eligibility`}>
                Public eligibility and selection vectors
              </Source>
            </div>
            <StakeShareDiagram />
          </div>
          <div className="protocol-two-column protocol-authentication">
            <HybridSignatureDiagram />
            <div className="protocol-copy">
              <h3>Two signatures. One authorization.</h3>
              <p>
                Every PoS block and checkpoint vote must carry valid Schnorr and
                ML-DSA-44 signatures over the same key-bound transcript. The
                transcript binds the network, purpose, both public keys and
                message digest. Missing either signature fails verification.
              </p>
              <ProtocolFormula
                expression={String.raw`V_{\mathrm{hybrid}}=V_{\mathrm{Schnorr}}(T)\land V_{\mathrm{ML\text{-}DSA\text{-}44}}(T)`}
                caption="Both verifiers must accept the shared transcript T. This summarizes the authentication rule, not the complete wire encoding."
              />
              <Source href={`${consensus}#cryptographic-backend`}>
                Hybrid authentication
              </Source>
            </div>
          </div>
          <div className="protocol-finality">
            <div>
              <CheckCheck size={27} />
              <h3>Confirmations are not finality.</h3>
              <p>
                Valid checkpoint-link votes must represent at least two-thirds
                of eligible value in the applicable delayed snapshot.
                Justification and finalization follow the protocol's
                source/target checkpoint rules.
              </p>
            </div>
            <div>
              <ProtocolFormula
                expression={String.raw`3\,V_{\mathrm{valid}}\geq 2\,W_{\mathrm{eligible}}`}
                caption="The eligible-weight quorum condition. It is one requirement of checkpoint finalization, not a finality certificate by itself."
              />
              <p className="protocol-footnote">
                If voting weight is insufficient, blocks may continue while
                finality pauses. Offline selected producers leave empty slots.
                There is no PoW fallback after activation.
              </p>
            </div>
          </div>
          <Source href={`${consensus}#finality-and-long-range-protection`}>
            Finality and long-range protection
          </Source>
        </div>
      </section>

      <section className="protocol-section protocol-surface" id="pq-addresses">
        <div className="container">
          <div className="protocol-section-heading">
            <p className="eyebrow">
              04 / <span className="pq-highlight">Post-Quantum addresses</span>
            </p>
            <h2>A new destination for your XVG.</h2>
            <p>
              Native <span className="pq-highlight">Post-Quantum</span> outputs
              use ML-DSA-44 spending authorization. Their address family is
              distinct from legacy and SegWit addresses.
            </p>
          </div>
          <div className="protocol-two-column">
            <AddressDiagram />
            <div className="protocol-copy">
              <h3>
                A single-key address commits to a{" "}
                <span className="pq-highlight">Post-Quantum</span> key.
              </h3>
              <p>
                A new, independent ML-DSA-44 public key is committed to a
                256-bit key ID. Bech32m encodes that ID with the network's
                prefix and checksum. Changing only the prefix does not convert
                an address to another network.
              </p>
              <p>
                Spending proves ownership with an ML-DSA-44 signature and a
                matching public key. The signing domain binds the transaction,
                input amount, network and applicable activation height. Coin
                spending does not offer a classical-signature fallback.
              </p>
              <dl className="protocol-key-sizes">
                <div>
                  <dt>Public key</dt>
                  <dd>1,312 bytes</dd>
                </div>
                <div>
                  <dt>Signature</dt>
                  <dd>2,420 bytes</dd>
                </div>
              </dl>
              <Source href={`${consensus}#native-pq-spending-and-withdrawals`}>
                Native <span className="pq-highlight">Post-Quantum</span>{" "}
                spending and address encoding
              </Source>
            </div>
          </div>
          <div className="protocol-migration">
            <ShieldCheck size={29} aria-hidden="true" />
            <div>
              <h3>
                <span className="pq-highlight">Post-Quantum</span> multisig
              </h3>
              <p>
                A multisig address commits to a policy that sets how many
                signatures are needed to spend. For example, a 2-of-3 policy
                lets any two of three key holders approve a payment. A policy
                can use up to five distinct ML-DSA-44 keys.
              </p>
              <p>
                On mainnet, multisig addresses can receive funds from block
                9,759,120. Policies requiring one or two signatures can also
                spend at that height. Policies requiring three to five
                signatures can spend once proof of stake starts at block
                9,780,000.
              </p>
              <Source href={`${consensus}#native-pq-multisig-custody`}>
                Multisig policy and spending rules
              </Source>
            </div>
          </div>
          <div className="protocol-migration">
            <KeyRound size={29} />
            <div>
              <h3>Legacy coins need an explicit move.</h3>
              <p>
                <span className="pq-highlight">Post-Quantum</span> consensus
                does not automatically protect legacy outputs. The wallet's
                legacy-to-<span className="pq-highlight">Post-Quantum</span>{" "}
                migration action creates an on-chain self-transfer to a
                wallet-owned <span className="pq-highlight">Post-Quantum</span>{" "}
                destination. Existing balances are not forcibly reassigned,
                frozen or destroyed. Back up the complete wallet after
                generating new{" "}
                <span className="pq-highlight">Post-Quantum</span> keys; an old
                backup or HD seed alone may not recover them.
              </p>
              <Source href={`${core}#move-legacy-balance-to-pq`}>
                Wallet migration and backup guidance
              </Source>
            </div>
          </div>
        </div>
      </section>

      <section className="protocol-section" id="stealthpq">
        <div className="container">
          <div className="protocol-section-heading">
            <p className="eyebrow">05 / REUSABLE RECEIVING CODES</p>
            <h2>StealthPQ</h2>
            <p>
              Share one receiving code. Get a fresh{" "}
              <span className="pq-highlight">Post-Quantum address</span> for
              every XVG payment. StealthPQ is scheduled to activate on mainnet
              at block 9,759,120, while proof of work continues.
            </p>
          </div>
          <div className="protocol-two-column">
            <div className="protocol-copy">
              <h3>Register once, receive repeatedly.</h3>
              <p>
                Register a receiving code in Verge-Qt and wait for confirmation
                before sharing it. Make a full wallet backup after registration
                and before sharing. A recovery phrase alone cannot restore the
                data your wallet uses to find payments.
              </p>
              <p>
                StealthPQ uses ML-KEM-768 to establish a shared secret for each
                payment and ML-DSA-44 to authorize spending. Your wallet finds
                incoming payments as it syncs, even if it was offline when they
                were sent. Destinations, amounts and later spends remain visible
                on-chain.
              </p>
              <Source href={`${stealthGuide}#receive-and-send-in-verge-qt`}>
                Set up StealthPQ in Verge-Qt
              </Source>
            </div>
            <figure className="address-diagram">
              <figcaption>ONE DONATION CODE, TWO PAYMENTS</figcaption>
              <ol>
                <li>
                  <HeartHandshake size={22} aria-hidden="true" />
                  <strong>Post one code on your donation page</strong>
                  <small>
                    Mainnet codes begin with <code>vergespqmain</code>
                  </small>
                </li>
                <li>
                  <Coins size={22} aria-hidden="true" />
                  <strong>The first donor sends XVG</strong>
                  <small>
                    Their wallet creates a fresh <code>vergeqx1</code> address
                  </small>
                </li>
                <li>
                  <Coins size={22} aria-hidden="true" />
                  <strong>The second donor uses the same code</strong>
                  <small>
                    Their wallet creates another <code>vergeqx1</code> address
                  </small>
                </li>
              </ol>
            </figure>
          </div>
        </div>
      </section>

      <section className="protocol-section protocol-surface" id="pqsmsg">
        <div className="container">
          <div className="protocol-section-heading">
            <p className="eyebrow">
              06 / <span className="pq-highlight">Post-Quantum SMSG</span>
            </p>
            <h2>Private messages. Public payment.</h2>
            <p>
              A separate wallet-to-wallet messaging protocol, with hybrid key
              establishment and authenticated encryption. Message bodies stay
              off-chain.
            </p>
          </div>
          <div className="protocol-two-column">
            <div className="protocol-copy">
              <h3>A chatkey is not a coin address.</h3>
              <p>
                A complete <code>QXchat1</code> chatkey bundles the recipient's
                messaging identity, ML-KEM public key, ML-DSA public key and
                network information. It is not a <code>vergeqx1</code> payment
                destination. Messaging, staking and coin-spending keys are
                independent.
              </p>
              <p>
                Each new message combines a fresh ML-KEM-768 shared secret with
                ephemeral secp256k1 ECDH. HKDF-SHA256 derives the encryption
                key. AES-256-GCM protects the body and authenticates envelope
                metadata; identified senders also sign with ML-DSA-44.
              </p>
              <ProtocolFormula
                expression={String.raw`(C,\tau)=\operatorname{AES\text{-}256\text{-}GCM.Enc}(K,N,M,A)`}
                caption="The derived key K, fresh nonce N, message M and authenticated envelope data A produce ciphertext C and authentication tag tau."
              />
              <Source href={`${consensus}#post-quantum-secure-messaging`}>
                <span className="pq-highlight">Post-Quantum SMSG</span> envelope
                and relay authorization
              </Source>
            </div>
            <MessagingDiagram />
          </div>
          <div className="protocol-message-facts">
            <div>
              <Fingerprint size={23} />
              <h3>Verify the contact.</h3>
              <p>
                Recipient bundles are pinned locally. Compare full fingerprints
                over an independently authenticated channel. New sends do not
                silently downgrade to classical encryption.
              </p>
            </div>
            <div>
              <Coins size={23} />
              <h3>Funding is visible.</h3>
              <p>
                Confirmed on-chain payment authorizes relay. The funding
                transaction, inputs and payment link remain public. Anonymous
                sender mode does not hide that funding.
              </p>
            </div>
            <div>
              <LockKeyhole size={23} />
              <h3>Keep the boundaries clear.</h3>
              <p>
                Retention is 1–31 days. There is no messaging ratchet or forward
                secrecy after long-term recipient secrets are compromised, and
                timing and routing metadata are not hidden.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="protocol-section protocol-security" id="security">
        <div className="container">
          <div className="protocol-section-heading">
            <p className="eyebrow">07 / SECURITY BOUNDARIES</p>
            <h2>Specific protections. Honest limits.</h2>
          </div>
          <div className="protocol-security-grid">
            <div>
              <ShieldCheck size={28} />
              <h3>What changes</h3>
              <ul>
                <li>
                  Public, stake-weighted selection replaces mining after
                  activation.
                </li>
                <li>
                  Blocks and checkpoint votes require both Schnorr and
                  ML-DSA-44.
                </li>
                <li>
                  Native <span className="pq-highlight">Post-Quantum</span>{" "}
                  outputs authorize coin spends with ML-DSA-44.
                </li>
                <li>
                  <span className="pq-highlight">Post-Quantum</span> messaging
                  combines ML-KEM with classical ECDH and authenticated
                  encryption.
                </li>
              </ul>
            </div>
            <div>
              <Network size={28} />
              <h3>What it does not promise</h3>
              <ul>
                <li>
                  Legacy outputs do not become quantum-resistant automatically.
                </li>
                <li>
                  Publicly predictable producers can still face targeted denial
                  of service.
                </li>
                <li>
                  Cryptography does not eliminate stake concentration, outages,
                  bugs or metadata exposure.
                </li>
                <li>
                  Long-offline nodes need a recent trusted checkpoint; peers
                  alone cannot supply that trust.
                </li>
              </ul>
            </div>
          </div>
          <p className="protocol-footnote">
            This page summarizes the published Core design. It is not an
            independent security audit, a live network status page or a
            guarantee against every quantum attack. Consensus parameters and
            formats in the implementation and specification are authoritative.
          </p>
          <div className="protocol-reference-links">
            <External href={consensus} className="button button-primary">
              <BookOpen size={18} />
              Read the consensus specification <ExternalLink size={15} />
            </External>
            <External href={core} className="button button-secondary">
              <Code2 size={18} />
              Explore Verge Core
            </External>
            <Link href="/wallets" className="text-link">
              Get a wallet <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
