"use client";

import { useEffect, useState } from "react";

// Tiny, nearly invisible visitor count in the top-left corner.
//
// Each phone/computer is counted once (remembered in the browser), so the
// number is roughly "how many different devices opened the site".
//
// Open the site once with  ?me  at the end of the link (e.g.
// https://your-site.vercel.app/?me) on your own devices and they will
// never be counted.

const COUNTED_KEY = "ml-visit-counted";
const IGNORE_KEY = "ml-visit-ignore";

function storage(key: string, value?: string): string | null {
  try {
    if (value !== undefined) localStorage.setItem(key, value);
    return localStorage.getItem(key);
  } catch {
    return null; // private mode / storage blocked
  }
}

export default function VisitCounter() {
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("me")) {
      storage(IGNORE_KEY, "1");
    }

    const shouldCount = !storage(IGNORE_KEY) && !storage(COUNTED_KEY);

    fetch("/api/visits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ count: shouldCount }),
    })
      .then((r) => r.json())
      .then(({ total }: { total: number | null }) => {
        if (typeof total !== "number") return;
        if (shouldCount) storage(COUNTED_KEY, "1");
        setTotal(total);
      })
      .catch(() => {});
  }, []);

  if (total === null) return null;

  return (
    <span className="visitCounter" aria-hidden="true">
      {total}
    </span>
  );
}
