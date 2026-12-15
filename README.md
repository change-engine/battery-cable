# battery-cable

Connect to Battery.

## `db-types <schemas> [name]`

Writes the types of the given database schemas to `src/__definitions__/<name>-definitions.ts` (`database` by default), from the database at `DATABASE_URL`.

## `rpc-types <worker>=<repository>...`

For a worker that calls other workers' RPC methods through a service binding to their `RpcEntrypoint`. Copies each worker's contract, the `src/rpc.d.ts` on its repository's default branch, to `src/__definitions__/<worker>/rpc.d.ts`, then runs `wrangler types` with each `src/__definitions__/<worker>/wrangler.jsonc`, so each binding is typed from its contract. The clone uses your own git access.

ecu writes the call as the project's `rpc-gen-types` script, with the configs that name each worker, and runs it before `type-check` when the project promotes.
