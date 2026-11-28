import { sql } from "drizzle-orm";
import { db } from "@/lib/db";

export type RateLimitResult = {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfter: number;
};

/**
 * Database-backed fixed-window rate limiter. Using Postgres rather than an
 * in-memory map means the limit still applies when the app runs on multiple
 * serverless instances.
 */
export async function checkRateLimit(
  key: string,
  limit: number,
  windowSeconds: number,
): Promise<RateLimitResult> {
  const result = (await db.execute(sql`
    INSERT INTO rate_limits (key, count, window_start)
    VALUES (${key}, 1, now())
    ON CONFLICT (key) DO UPDATE SET
      count = CASE
        WHEN rate_limits.window_start < now() - (${windowSeconds} * interval '1 second')
          THEN 1
        ELSE rate_limits.count + 1
      END,
      window_start = CASE
        WHEN rate_limits.window_start < now() - (${windowSeconds} * interval '1 second')
          THEN now()
        ELSE rate_limits.window_start
      END
    RETURNING count, window_start
  `)) as unknown as {
    rows: Array<{ count: number; window_start: Date | string }>;
  };

  const row = result.rows[0];
  if (!row) {
    return { allowed: true, limit, remaining: limit - 1, retryAfter: 0 };
  }

  const count = Number(row.count);
  const windowStart = new Date(row.window_start).getTime();
  const resetAt = windowStart + windowSeconds * 1000;
  const retryAfter = Math.max(1, Math.ceil((resetAt - Date.now()) / 1000));
  const allowed = count <= limit;

  return {
    allowed,
    limit,
    remaining: Math.max(0, limit - count),
    retryAfter: allowed ? 0 : retryAfter,
  };
}
