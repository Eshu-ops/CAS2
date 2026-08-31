"use client";

import { useEffect, useState } from "react";

// No backend wired up yet — this drifts gently around a base number so the
// top row isn't empty. Swap the effect for a real subscriber count (e.g.
// from Vercel KV, a WebSocket, or an analytics endpoint) when one exists.
export function ListenerCount({ base = 42 }: { base?: number }) {
  const [count, setCount] = useState(base);

  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => {
        const drift = Math.round((Math.random() - 0.5) * 4);
        return Math.max(1, c + drift);
      });
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="flex items-center gap-1.5 text-[11px] text-white/60">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_6px_rgba(252,211,77,0.8)]" />
      {count} listening now
    </span>
  );
}
