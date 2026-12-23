const { createAdvisoryLockManager } = require("pg-advisory-lock")
const { createTestAdvisoryLockManager } = require("pg-advisory-lock/testing")

async function main() {
  await createAdvisoryLockManager("postgres://localhost").close()
  const result = await createTestAdvisoryLockManager().withLock("job", async () => "done")
  console.log(JSON.stringify({ result }))
}

void main()
