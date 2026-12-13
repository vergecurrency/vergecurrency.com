const github = "https://github.com/vergecurrency";

export const rpcConfig = `[test]
rpcuser=verge_dev
rpcpassword=replace-with-a-long-random-password`;

export const rpcEnvironment = `export VERGE_RPC_USER=verge_dev
export VERGE_RPC_PASSWORD='your-config-password'`;

export const dockerStart = String.raw`docker volume create verge-testnet
docker run -d --name vergetestnet --restart unless-stopped \
  --pull=always \
  --mount source=verge-testnet,target=/coin/home \
  --health-cmd="verge-cli -datadir=/coin/home -testnet getblockchaininfo" \
  -p 21104:21104 \
  vergecurrency/verge:latest \
  verged -daemon=0 -datadir=/coin/home -testnet -printtoconsole`;

export const dockerInspect = `docker exec vergetestnet verge-cli -datadir=/coin/home -testnet getblockchaininfo
docker exec vergetestnet verge-cli -datadir=/coin/home -testnet getposinfo`;

export const bitcoreSetup = `git clone ${github}/bitcore.git
cd bitcore
npm ci
cp bitcore-xvg.config.example.json bitcore.config.json`;

export const libraries = [
  {
    id: "bitcore-lib-xvg",
    title: "Bitcore Lib XVG",
    repository: `${github}/bitcore-lib-xvg`,
    runtime: "JavaScript / Node.js 22.12+",
    summary:
      "Create and validate Verge addresses, derive keys, and build transactions offline. No Verge Core node is required for this example.",
    usage:
      "From the package directory, save this as address.cjs and run node address.cjs. It generates a throwaway Post-Quantum testnet address; do not fund it.",
    install: `git clone ${github}/bitcore-lib-xvg.git
cd bitcore-lib-xvg/packages/bitcore-lib
npm ci`,
    file: "address.cjs",
    example: `const { Address, Networks, PQ } = require("./");

const network = Networks.testnet;
const address = new PQ.PrivateKey().toAddress(network).toString();

console.log(address);
console.log(Address.isValid(address, network));`,
  },
  {
    id: "nodejs",
    title: "Node.js",
    repository: `${github}/nodejs-verge`,
    runtime: "Node.js 20+ / Git / TypeScript types included",
    summary:
      "Call Verge Core from JavaScript or TypeScript using nodejs-verge.",
    install: `git clone ${github}/nodejs-verge.git
cd nodejs-verge
npm ci
npm run build`,
    file: "chain.cjs",
    run: "node chain.cjs",
    example: `const { Client } = require("./");

const rpc = new Client({
  host: "127.0.0.1",
  port: 20104,
  user: process.env.VERGE_RPC_USER,
  pass: process.env.VERGE_RPC_PASSWORD,
});

rpc.call("getblockchaininfo").then(console.log).catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});`,
  },
  {
    id: "python",
    title: "Python",
    repository: `${github}/verge-python3`,
    runtime: "Python 3.10+ / Git",
    summary:
      "Use the vergerpc module for Python scripts and services. Install it in an activated virtual environment to keep dependencies local to the project.",
    install: `python -m pip install git+${github}/verge-python3.git`,
    file: "chain.py",
    run: "python chain.py",
    example: `import os
import vergerpc

rpc = vergerpc.connect_to_remote(
    user=os.environ["VERGE_RPC_USER"],
    password=os.environ["VERGE_RPC_PASSWORD"],
    host="127.0.0.1",
    port=20104,
)

print(rpc.getblockchaininfo())`,
  },
  {
    id: "php",
    title: "PHP",
    repository: `${github}/php-verge`,
    runtime: "PHP 8.1+ / cURL / Composer / Git",
    summary:
      "Connect a PHP application to Verge Core using Composer's autoloader.",
    install: `git clone ${github}/php-verge.git
cd php-verge
composer install`,
    file: "chain.php",
    run: "php chain.php",
    example: String.raw`<?php
require __DIR__ . '/vendor/autoload.php';

$user = rawurlencode(getenv('VERGE_RPC_USER'));
$pass = rawurlencode(getenv('VERGE_RPC_PASSWORD'));
$rpc = new Verge\RPC("http://$user:$pass@127.0.0.1:20104/");

print_r($rpc->getblockchaininfo());`,
  },
  {
    id: "ruby",
    title: "Ruby",
    repository: `${github}/verge-ruby-client`,
    runtime: "Ruby 3.2+ / Git",
    summary:
      "Call Verge Core using Ruby method names such as get_blockchain_info.",
    install: `git clone ${github}/verge-ruby-client.git
cd verge-ruby-client`,
    file: "chain.rb",
    run: "ruby -Ilib chain.rb",
    example: `require "verge_client"

rpc = VERGEClient.new(
  host: "127.0.0.1",
  port: 20_104,
  user: ENV.fetch("VERGE_RPC_USER"),
  password: ENV.fetch("VERGE_RPC_PASSWORD")
)

p rpc.get_blockchain_info`,
  },
];
