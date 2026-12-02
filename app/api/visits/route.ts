// Visit counter stored in Upstash Redis (added to the Vercel project from
// Vercel → Storage → Upstash for Redis). Talks to Upstash's REST API with
// plain fetch, so no extra package is needed.

const KEY = "my-love:visits";

// The Vercel integration sets the KV_* names; a direct Upstash setup uses
// the UPSTASH_* names. Either works.
const URL_ = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

// Secret phrase that resets the counter. It lives only on the server, so it
// never appears in the site's code in the browser. You can override it with
// a COUNTER_RESET_PHRASE environment variable on Vercel.
const RESET_PHRASE = process.env.COUNTER_RESET_PHRASE ?? "reset the counter by aakash";

const normalize = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");

async function redis(command: "incr" | "get" | "reset"): Promise<number | null> {
  if (!URL_ || !TOKEN) return null; // database not connected (e.g. local dev)

  const path = command === "reset" ? `set/${KEY}/0` : `${command}/${KEY}`;
  const res = await fetch(`${URL_}/${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}` },
    cache: "no-store",
  });
  if (!res.ok) return null;

  if (command === "reset") return 0;
  const { result } = (await res.json()) as { result: string | number | null };
  return result === null ? 0 : Number(result);
}

// POST { count: true }       -> adds this visit and returns the new total
// POST { count: false }      -> just returns the total
// POST { reset: "<phrase>" } -> sets the total to 0 if the phrase is right
export async function POST(request: Request) {
  let body: { count?: unknown; reset?: unknown } = {};
  try {
    body = (await request.json()) ?? {};
  } catch {
    // no body: just read
  }

  try {
    if (typeof body.reset === "string") {
      if (normalize(body.reset) !== normalize(RESET_PHRASE)) {
        return Response.json({ ok: false }, { status: 403 });
      }
      const total = await redis("reset");
      return Response.json({ ok: total !== null, total });
    }

    const total = await redis(body.count ? "incr" : "get");
    return Response.json({ total });
  } catch {
    return Response.json({ total: null });
  }
}
