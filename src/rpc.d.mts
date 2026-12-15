/**
 * Copies each worker's RPC contract, the `src/rpc.d.ts` on its repo's default branch, to
 * `src/__definitions__/<worker>/rpc.d.ts` under `root` (by default the working directory).
 * `workers` maps each worker's name to its repository, as git clone takes it.
 */
export declare function copyContracts(
  workers: Record<string, string>,
  options?: { root?: string },
): void;
