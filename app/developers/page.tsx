import { ArrowUpRight, Droplet, Radar } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { External, PageHeading } from "@/components/ui";
import { CopySnippet } from "./copy-snippet";
import {
  bitcoreSetup,
  dockerInspect,
  dockerStart,
  libraries,
  rpcConfig,
  rpcEnvironment,
} from "./examples";
import "./developers.css";

export const metadata: Metadata = {
  title: "Developers",
  description:
    "Run Verge testnet with Core or Docker and get started with Verge libraries for JavaScript, Python, PHP, and Ruby.",
  alternates: { canonical: "/developers/" },
};

const coreRepo = "https://github.com/vergecurrency/verge";
const dockerRepo = "https://github.com/vergecurrency/Docker-Verge-Daemon";
const bitcoreRepo = "https://github.com/vergecurrency/bitcore";

function Snippet({ label, code }: { label: string; code: string }) {
  return (
    <figure className="dev-snippet">
      <figcaption>
        {label}
        <CopySnippet label={label} code={code} />
      </figcaption>
      <pre>
        <code>{code}</code>
      </pre>
    </figure>
  );
}

function SourceLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <External href={href} className="text-link">
      {children} <ArrowUpRight size={15} aria-hidden="true" />
    </External>
  );
}

export default function DevelopersPage() {
  return (
    <>
      <div className="dev-heading">
        <PageHeading
          eyebrow="DEVELOPER QUICKSTART"
          title="Build on"
          accent="Verge"
        >
          <p>
            Run a testnet node, get test XVG, and make your first call from the
            library that fits your project.
          </p>
        </PageHeading>
      </div>

      <div className="container dev-layout">
        <nav className="dev-contents" aria-label="On this page">
          <div>
            <p>Testnet</p>
            <ul>
              <li>
                <a href="#testnet">Network and faucet</a>
              </li>
              <li>
                <a href="#electrumx">ElectrumX</a>
              </li>
              <li>
                <a href="#verge-core">Verge Core</a>
              </li>
              <li>
                <a href="#docker">Docker</a>
              </li>
              <li>
                <a href="#rpc">RPC setup</a>
              </li>
            </ul>
          </div>
          <div>
            <p>Libraries</p>
            <ul>
              {libraries.map(({ id, title }) => (
                <li key={id}>
                  <a href={`#${id}`}>{title}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p>Infrastructure</p>
            <ul>
              <li>
                <a href="#bitcore">Bitcore</a>
              </li>
              <li>
                <a href="#resources">More resources</a>
              </li>
            </ul>
          </div>
        </nav>

        <div className="dev-reference">
          <section className="dev-section" aria-labelledby="testnet">
            <p className="dev-kicker">GET CONNECTED</p>
            <h2 id="testnet">Public testnet</h2>
            <p>
              Use testnet to try integrations, Post-Quantum payments, and proof
              of stake without using mainnet funds. Test XVG has no monetary
              value.
            </p>
            <div className="dev-actions">
              <External
                href="https://testnet.vergecurrency.com"
                className="button button-primary"
              >
                <Radar size={18} aria-hidden="true" /> Testnet explorer
              </External>
              <External
                href="https://faucet.vergecurrency.com"
                className="button button-outline"
              >
                <Droplet size={18} aria-hidden="true" /> Testnet faucet
              </External>
            </div>
            <dl className="dev-network">
              <div>
                <dt>Network flag</dt>
                <dd>
                  <code>-testnet</code>
                </dd>
              </div>
              <div>
                <dt>P2P port</dt>
                <dd>
                  <code>21104</code>
                </dd>
              </div>
              <div>
                <dt>RPC port</dt>
                <dd>
                  <code>20104</code>
                </dd>
              </div>
              <div>
                <dt>Post-Quantum address prefix</dt>
                <dd>
                  <code>vergeqxtest1</code>
                </dd>
              </div>
            </dl>
            <ol className="dev-steps">
              <li>
                Create a <a href="#verge-core">testnet receiving address</a> in
                Verge Core.
              </li>
              <li>
                Submit only your public receiving address to the faucet. Never
                share your seed or private key.
              </li>
              <li>
                Open the transaction ID (txid) in the explorer to track
                confirmations.
              </li>
            </ol>
            <Link href="/blockchain-specs/" className="text-link">
              See the blockchain specs{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </section>

          <section className="dev-section" aria-labelledby="electrumx">
            <h2 id="electrumx">ElectrumX connection menu</h2>
            <p>Connect your Electrum client to Verge testnet.</p>
            <dl className="dev-network">
              <div>
                <dt>TCP</dt>
                <dd>
                  <code>testnet.electrum-verge.cloud:51001</code>
                </dd>
              </div>
              <div>
                <dt>SSL / TLS</dt>
                <dd>
                  <code>testnet.electrum-verge.cloud:51002</code>
                </dd>
              </div>
              <div>
                <dt>WSS</dt>
                <dd>
                  <code>wss://testnet.electrum-verge.cloud:51004/</code>
                </dd>
              </div>
            </dl>
          </section>

          <section className="dev-section" aria-labelledby="verge-core">
            <p className="dev-kicker">NATIVE NODE</p>
            <h2 id="verge-core">Verge Core</h2>
            <p>
              Install a v27-series build. Start <code>verged</code> in one
              terminal or launch the desktop wallet with{" "}
              <code>verge-qt -testnet</code>. Testnet keeps its chain and
              wallets separate from mainnet in <code>testnet3</code>.
            </p>
            <div className="dev-links">
              <SourceLink href={coreRepo}>Source</SourceLink>
              <SourceLink href={`${coreRepo}/releases/latest`}>
                Download Verge Core
              </SourceLink>
              <SourceLink href={`${coreRepo}/blob/master/RPC.md`}>
                RPC reference
              </SourceLink>
            </div>
            <Snippet
              label="Start Verge Core on testnet"
              code="verged -testnet"
            />
            <p>
              In a second terminal, check that <code>chain</code> is{" "}
              <code>test</code>. The node is caught up when{" "}
              <code>initialblockdownload</code> is <code>false</code>.
            </p>
            <Snippet
              label="Check testnet sync and proof of stake"
              code={`verge-cli -testnet getblockchaininfo\nverge-cli -testnet getposinfo`}
            />
            <p>
              To claim test coins from the faucet, make an address in a wallet
              you control. If you already have a testnet wallet, use its name
              instead of creating <code>dev-test</code>.
            </p>
            <Snippet
              label="Create a testnet receiving address"
              code={
                'verge-cli -testnet createwallet "dev-test"\nverge-cli -testnet -rpcwallet=dev-test getnewaddress "faucet" "pq"'
              }
            />
          </section>

          <section className="dev-section" aria-labelledby="docker">
            <p className="dev-kicker">CONTAINER NODE</p>
            <h2 id="docker">Docker Verge Daemon</h2>
            <p>
              Run the latest published Verge daemon in Docker with a persistent
              volume. The health check queries testnet, and only the peer port
              is published. Omit <code>-p 21104:21104</code> if you do not need
              inbound peers or already have a testnet node on that port.
            </p>
            <div className="dev-links">
              <SourceLink href={dockerRepo}>Docker repository</SourceLink>
              <SourceLink href={`${dockerRepo}#testnet`}>
                Container documentation
              </SourceLink>
            </div>
            <Snippet
              label="Start the testnet container (Bash)"
              code={dockerStart}
            />
            <p>
              <code>--pull=always</code> checks for a newer image before
              creating the container. To upgrade an existing container, recreate
              it with the same volume; restarting alone does not update the
              image.
            </p>
            <p>
              Use <code>docker exec</code> for local RPC calls without exposing
              the RPC port on your host.
            </p>
            <Snippet
              label="Inspect the testnet container"
              code={dockerInspect}
            />
          </section>

          <section className="dev-section" aria-labelledby="rpc">
            <p className="dev-kicker">CLIENT SETUP</p>
            <h2 id="rpc">Connect a local RPC client</h2>
            <p>
              The language examples connect to Verge Core on{" "}
              <code>127.0.0.1:20104</code>. For a native node, add these
              settings to <code>VERGE.conf</code>, choose your own long, random
              password, and restart Core. If you use the desktop wallet, also
              set <code>server=1</code> before the <code>[test]</code> section.
            </p>
            <Snippet label="VERGE.conf" code={rpcConfig} />
            <p>
              Set the same credentials in your shell before running a client.
              Keep RPC on localhost and leave port <code>20104</code>{" "}
              unpublished in Docker. Use the commands above to query a
              containerized node directly.
            </p>
            <Snippet
              label="RPC environment variables (Bash)"
              code={rpcEnvironment}
            />
          </section>

          {libraries.map((library) => (
            <section
              className="dev-section"
              key={library.id}
              aria-labelledby={library.id}
            >
              <p className="dev-kicker">{library.runtime}</p>
              <h2 id={library.id}>{library.title}</h2>
              <p>{library.summary}</p>
              <div className="dev-links">
                <SourceLink href={library.repository}>
                  {library.repository.split("/").at(-1)} on GitHub
                </SourceLink>
                {library.id === "nodejs" && (
                  <SourceLink href="https://www.npmjs.com/package/@vergecurrency/nodejs-verge">
                    @vergecurrency/nodejs-verge on npm
                  </SourceLink>
                )}
                {library.id === "bitcore-lib-xvg" && (
                  <>
                    <SourceLink href="https://www.npmjs.com/package/bitcore-lib-xvg">
                      bitcore-lib-xvg on npm
                    </SourceLink>
                    <SourceLink
                      href={`${library.repository}/tree/master/packages/bitcore-lib`}
                    >
                      SDK documentation
                    </SourceLink>
                  </>
                )}
              </div>
              <Snippet
                label={`Install ${library.title} library`}
                code={library.install}
              />
              {library.usage ? (
                <p>{library.usage}</p>
              ) : (
                <p>
                  Save as <code>{library.file}</code> in your current directory
                  and run <code>{library.run}</code> with your{" "}
                  <a href="#rpc">RPC environment</a> set. Expect{" "}
                  <code>chain: test</code> in the response.
                </p>
              )}
              <Snippet label={library.file} code={library.example} />
            </section>
          ))}

          <section className="dev-section" aria-labelledby="bitcore">
            <p className="dev-kicker">INDEXER / API / WALLET SERVICE</p>
            <h2 id="bitcore">Bitcore</h2>
            <p>
              Use the full Bitcore stack when you need an indexed API or wallet
              service rather than the standalone address and transaction SDK.
              Start MongoDB and a Verge Core testnet node with local RPC
              credentials first.
            </p>
            <div className="dev-links">
              <SourceLink href={bitcoreRepo}>Bitcore repository</SourceLink>
              <SourceLink
                href={`${bitcoreRepo}/blob/master/SETUP.md#running-verge`}
              >
                Setup guide
              </SourceLink>
            </div>
            <p>
              Use the Node and npm versions pinned in the repository before
              installing.
            </p>
            <Snippet
              label="Install Bitcore and copy the XVG configuration"
              code={bitcoreSetup}
            />
            <ol className="dev-steps">
              <li>
                In <code>bitcore.config.json</code>, rename{" "}
                <code>bitcoreNode.chains.XVG.mainnet</code> to{" "}
                <code>bitcoreNode.chains.XVG.testnet</code>.
              </li>
              <li>
                Set the local trusted peer port to <code>21104</code> and the
                local RPC port to <code>20104</code>, with the same username and
                password as Core.
              </li>
              <li>
                If running the wallet service, rename{" "}
                <code>
                  bitcoreWalletService.blockchainExplorerOpts.xvg.livenet
                </code>{" "}
                to{" "}
                <code>
                  bitcoreWalletService.blockchainExplorerOpts.xvg.testnet
                </code>
                .
              </li>
            </ol>
            <Snippet label="Start Bitcore Node" code="npm run node" />
            <p>
              The XVG testnet API is under <code>/api/XVG/testnet</code>. For
              the optional wallet service, run <code>npm run bws</code> in a
              second terminal.
            </p>
          </section>

          <section className="dev-section" aria-labelledby="resources">
            <p className="dev-kicker">KEEP BUILDING</p>
            <h2 id="resources">More resources</h2>
            <ul className="dev-resources">
              <li>
                <SourceLink href="https://github.com/vergecurrency/verge-mempool">
                  Verge Mempool
                </SourceLink>
              </li>
              <li>
                <SourceLink href="https://github.com/orgs/vergecurrency/repositories?q=elect">
                  Electrum infrastructure
                </SourceLink>
              </li>
              <li>
                <Link
                  className="text-link"
                  href="/developers/wallet-setup-instructions"
                >
                  Wallet setup
                </Link>
              </li>
              <li>
                <Link
                  className="text-link"
                  href="/developers/verge-vendor-integration"
                >
                  Accept Verge
                </Link>
              </li>
              <li>
                <SourceLink href="https://github.com/orgs/vergecurrency/repositories">
                  More repositories
                </SourceLink>
              </li>
              <li>
                <SourceLink href={`${coreRepo}/blob/master/CONTRIBUTING.md`}>
                  Contribution guide
                </SourceLink>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
