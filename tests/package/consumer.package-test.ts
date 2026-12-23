// Checks the packed package in consumer projects; the `test:package` script builds it first.

import { afterAll, beforeAll, describe, expect, test } from "bun:test"
import { join } from "node:path"

import { type Consumer, createConsumer, pack, type PackedPackage } from "npm-consumer"

let packed: PackedPackage

beforeAll(async () => {
  packed = await pack()
}, 60_000)

afterAll(() => packed?.dispose())

// The current major version of postgres.js, and the oldest version that `peerDependencies` allow.
describe.each(["postgres", "postgres-3"])("with %s", postgres => {
  let consumer: Consumer

  beforeAll(async () => {
    consumer = await createConsumer({
      package: packed,
      fixtures: join(import.meta.dirname, "fixtures"),
      dependencies: { postgres, "@types/node": "@types/node" },
    })
  }, 60_000)

  afterAll(() => consumer?.dispose())

  test(
    "emits declarations of the consumer and type-checks them",
    // The declarations of postgres.js need the types of Node.js.
    () => consumer.checkDeclarations({ compilerOptions: { types: ["node"] } }),
    60_000,
  )

  // CommonJS consumers load the package through require(esm).
  test.each(["main.mjs", "commonjs.cjs"])("runs %s on node", async file => {
    const { stdout } = await consumer.run("node", [file])
    expect(JSON.parse(stdout) as unknown).toEqual({ result: "done" })
  })
})
