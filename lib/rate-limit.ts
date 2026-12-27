import "server-only";
import { createHash } from "node:crypto";

const MAX_MESSAGES = 5;
const WINDOW_SECONDS = 60 * 60;

/** Used only when no shared store is set up: each server instance counts for itself. */
const localCounts = new Map<string, { count: number; resetAt: number }>();

function countLocally(key: string): number {
  const now = Date.now();
  for (const [storedKey, { resetAt }] of localCounts) {
    if (resetAt <= now) localCounts.delete(storedKey);
  }
  const entry = localCounts.get(key) ?? { count: 0, resetAt: now + WINDOW_SECONDS * 1000 };
  entry.count += 1;
  localCounts.set(key, entry);
  return entry.count;
}

/** Counts in Upstash Redis over HTTP, which every serverless instance shares. */
async function countInRedis(key: string, url: string, token: string): Promise<number> {
  const response = await fetch(`${url}/multi-exec`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify([
      ["SET", key, 0, "EX", WINDOW_SECONDS, "NX"],
      ["INCR", key],
    ]),
    cache: "no-store",
    signal: AbortSignal.timeout(3000),
  });
  if (!response.ok) throw new Error(`Rate limit store answered ${response.status}`);
  const results = (await response.json()) as { result?: unknown }[];
  const count = results[1]?.result;
  if (typeof count !== "number") throw new Error("Rate limit store sent an unexpected answer");
  return count;
}

/** True when this visitor has sent too many messages in the last hour. */
export async function isRateLimited(address: string): Promise<boolean> {
  // Addresses are hashed, so the store never holds a readable IP.
  const key = `contact:${createHash("sha256").update(`serioussilly:${address}`).digest("hex").slice(0, 32)}`;
  const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = process.env;

  if (url && token) {
    try {
      return (await countInRedis(key, url, token)) > MAX_MESSAGES;
    } catch (error) {
      // A broken counter should not stop a client from reaching us.
      console.error("Rate limit store unavailable, counting locally.", error);
    }
  }
  return countLocally(key) > MAX_MESSAGES;
}
