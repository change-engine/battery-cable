import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Copies each bound worker's RPC contract, the src/rpc.d.ts on its repo's default branch, to
// src/__definitions__/<worker>/rpc.d.ts. The clone uses the git access of whoever runs it: a
// developer's own, or the token that CI gives git.
export function copyContracts(workers, { root = "." } = {}) {
  for (const [worker, repository] of Object.entries(workers)) {
    const clone = fs.mkdtempSync(path.join(os.tmpdir(), "rpc-"));
    try {
      execFileSync("git", ["clone", "--quiet", "--depth", "1", "--no-checkout", repository, clone]);
      const contract = execFileSync("git", ["-C", clone, "cat-file", "blob", "HEAD:src/rpc.d.ts"]),
        dir = path.join(root, "src/__definitions__", worker);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "rpc.d.ts"), contract);
    } finally {
      fs.rmSync(clone, { recursive: true, force: true });
    }
  }
}
