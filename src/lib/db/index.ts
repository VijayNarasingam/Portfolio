import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const globalForDb = globalThis as unknown as {
  __portfolioPool?: Pool;
};

function createPool() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.example to .env.local and add your PostgreSQL connection string.",
    );
  }

  return new Pool({
    connectionString,
    max: process.env.NODE_ENV === "production" ? 5 : 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
    allowExitOnIdle: process.env.NODE_ENV !== "production",
  });
}

export const pool = globalForDb.__portfolioPool ?? createPool();

if (process.env.NODE_ENV !== "production") {
  globalForDb.__portfolioPool = pool;
}

export const db = drizzle(pool, { schema });

export type Database = typeof db;
export { schema };
