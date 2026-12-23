import { createAdvisoryLockManager } from "pg-advisory-lock"
import { createTestAdvisoryLockManager } from "pg-advisory-lock/testing"
import postgres from "postgres"

export const locksFromUrl = createAdvisoryLockManager("postgres://localhost")
export const locksFromOptions = createAdvisoryLockManager({ host: "localhost", max: 2 })
export const locksFromSql = createAdvisoryLockManager(postgres("postgres://localhost"))
export const testLocks = createTestAdvisoryLockManager()

export const jobs = locksFromUrl.namespace("jobs")
export const jobMutex = jobs.createMutex("import")
export const runJob = () => jobMutex.tryWithLock(async () => "done")
