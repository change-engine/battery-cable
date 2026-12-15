import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { copyContracts } from "../src/rpc.mjs";

describe("copyContracts", () => {
  let tmp;

  beforeEach(() => {
    tmp = fs.mkdtempSync(path.join(os.tmpdir(), "rpc-"));
  });

  afterEach(() => {
    fs.rmSync(tmp, { recursive: true, force: true });
  });

  it("copies the contract on the repo's default branch, unchanged", () => {
    // Unformatted on purpose: the copy is the contract as committed there.
    const contract = "export interface   A {}\r\n",
      repository = path.join(tmp, "central-locking"),
      git = (...args) => execFileSync("git", ["-C", repository, ...args]);
    fs.mkdirSync(path.join(repository, "src"), { recursive: true });
    fs.writeFileSync(path.join(repository, "src/rpc.d.ts"), contract);
    git("init", "--quiet");
    git("add", ".");
    git(
      "-c",
      "user.name=test",
      "-c",
      "user.email=test@example.com",
      "commit",
      "--quiet",
      "-m",
      "contract",
    );
    // A change that is not committed is not the contract.
    fs.writeFileSync(path.join(repository, "src/rpc.d.ts"), "export interface B {}\n");

    copyContracts({ "central-locking": repository }, { root: path.join(tmp, "remap") });

    expect(
      fs.readFileSync(path.join(tmp, "remap/src/__definitions__/central-locking/rpc.d.ts"), "utf8"),
    ).toBe(contract);
  });
});
