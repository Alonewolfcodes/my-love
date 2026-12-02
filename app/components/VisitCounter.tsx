"use client";

import { useEffect, useRef, useState } from "react";

// Tiny, nearly invisible visitor count in the top-left corner.
//
// Each phone/computer is counted once (remembered in the browser), so the
// number is roughly "how many different devices opened the site".
//
// Open the site once with  ?me  at the end of the link (e.g.
// https://your-site.vercel.app/?me) on your own devices and they will
// never be counted.
//
// Tap the number to open a small hidden box. Typing the secret reset phrase
// and pressing Enter sets the counter back to 0. (The phrase is checked on
// the server, see app/api/visits/route.ts.)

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
  const [boxOpen, setBoxOpen] = useState(false);
  const [phrase, setPhrase] = useState("");
  const [status, setStatus] = useState<"idle" | "wrong" | "done">("idle");
  const inputRef = useRef<HTMLInputElement>(null);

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

  useEffect(() => {
    if (boxOpen) inputRef.current?.focus();
  }, [boxOpen]);

  function closeBox() {
    setBoxOpen(false);
    setPhrase("");
    setStatus("idle");
  }

  async function submitReset(e: React.FormEvent) {
    e.preventDefault();
    if (!phrase.trim()) return closeBox();

    try {
      const res = await fetch("/api/visits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reset: phrase }),
      });
      const data = (await res.json()) as { ok?: boolean; total?: number };

      if (res.ok && data.ok) {
        setTotal(0);
        setStatus("done");
        setTimeout(closeBox, 900);
      } else {
        setStatus("wrong");
        setPhrase("");
        setTimeout(() => setStatus("idle"), 900);
      }
    } catch {
      closeBox();
    }
  }

  if (total === null) return null;

  return (
    <div className="visitCounter">
      <button
        type="button"
        className="visitCounterNumber"
        onClick={() => (boxOpen ? closeBox() : setBoxOpen(true))}
        aria-label="Visits"
      >
        {total}
      </button>

      {boxOpen && (
        <form onSubmit={submitReset} className="visitCounterForm">
          <input
            ref={inputRef}
            value={phrase}
            onChange={(e) => setPhrase(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && closeBox()}
            className={`visitCounterInput ${status === "wrong" ? "wrong" : ""}`}
            placeholder={status === "done" ? "done ✓" : "…"}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="done"
          />
        </form>
      )}
    </div>
  );
}
