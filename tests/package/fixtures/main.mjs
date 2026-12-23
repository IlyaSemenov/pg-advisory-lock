import { createAdvisoryLockManager } from "pg-advisory-lock"
import { createTestAdvisoryLockManager } from "pg-advisory-lock/testing"

// postgres.js connects on the first query, so this needs no server.
await createAdvisoryLockManager("postgres://localhost").close()

const result = await createTestAdvisoryLockManager().withLock("job", async () => "done")
console.log(JSON.stringify({ result }))
