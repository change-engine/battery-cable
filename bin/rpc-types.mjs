#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { copyContracts } from "../src/rpc.mjs";

// Usage: rpc-types <worker>=<repository>... ecu writes the call as the project's rpc-gen-types script.
const workers = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const at = arg.indexOf("=");
    if (at < 1) {
      console.error(`Not <worker>=<repository>: ${arg}`);
      process.exit(1);
    }
    return [arg.slice(0, at), arg.slice(at + 1)];
  }),
);

copyContracts(workers);

// Each src/__definitions__/<worker>/wrangler.jsonc, which ecu writes, names the worker in each env,
// so wrangler types each binding to its RpcEntrypoint from the copy.
execFileSync(
  "wrangler",
  [
    "types",
    "--env-file=/dev/null",
    "--strict-vars=false",
    "-c",
    "wrangler.jsonc",
    ...Object.keys(workers).flatMap((worker) => [
      "-c",
      `src/__definitions__/${worker}/wrangler.jsonc`,
    ]),
  ],
  { stdio: "inherit" },
);
