// Small in-memory sliding-window rate limiter. Each server instance keeps its own counters,
// so on a multi-instance host the effective limit is per instance — enough to stop casual abuse.
// For stricter limits, replace with a shared store (see README → Contact form).

const hits = new Map<string, number[]>();

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  }
  return true;
}

export const __resetRateLimit = () => hits.clear();
