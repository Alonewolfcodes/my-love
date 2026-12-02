// Visit counter stored in Upstash Redis (added to the Vercel project from
// Vercel → Storage → Upstash for Redis). Talks to Upstash's REST API with
// plain fetch, so no extra package is needed.

const KEY = "my-love:visits";

// The Vercel integration sets the KV_* names; a direct Upstash setup uses
// the UPSTASH_* names. Either works.
const URL_ = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(command: "incr" | "get"): Promise<number | null> {
  if (!URL_ || !TOKEN) return null; // database not connected (e.g. local dev)

  const res = await fetch(`${URL_}/${command}/${KEY}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}` },
    cache: "no-store",
  });
  if (!res.ok) return null;

  const { result } = (await res.json()) as { result: string | number | null };
  return result === null ? 0 : Number(result);
}

// POST { count: true }  -> adds this visit and returns the new total
// POST { count: false } -> just returns the total
export async function POST(request: Request) {
  let count = false;
  try {
    count = Boolean((await request.json())?.count);
  } catch {
    // no body: just read
  }

  try {
    const total = await redis(count ? "incr" : "get");
    return Response.json({ total });
  } catch {
    return Response.json({ total: null });
  }
}
