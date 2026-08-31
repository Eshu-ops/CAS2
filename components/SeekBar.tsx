"use client";

import { useRef, useState } from "react";
import { formatTime } from "@/lib/format";

type SeekBarProps = {
  currentTime: number;
  duration: number;
  onSeek: (seconds: number) => void;
  variant: "desktop" | "mobile";
};

// Defined at module scope: created once, never remounted by a parent
// re-render, so its internal drag state (and any CSS animation on a
// sibling) survives every progress tick untouched.
export function SeekBar({ currentTime, duration, onSeek, variant }: SeekBarProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragRatio, setDragRatio] = useState<number | null>(null);

  const ratio = duration > 0 ? (dragRatio ?? currentTime / duration) : 0;

  function ratioFromPointer(clientX: number) {
    const el = trackRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    const r = ratioFromPointer(e.clientX);
    setDragRatio(r);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (dragRatio === null) return;
    setDragRatio(ratioFromPointer(e.clientX));
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (dragRatio === null) return;
    onSeek(dragRatio * duration);
    setDragRatio(null);
  }

  const railHeight = variant === "desktop" ? "h-[3px]" : "h-1";
  const hitAreaHeight = variant === "desktop" ? "h-6" : "h-8";

  return (
    <div className="flex w-full items-center gap-2">
      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`group relative flex ${hitAreaHeight} w-full touch-none items-center`}
        role="slider"
        aria-label="Seek"
        aria-valuemin={0}
        aria-valuemax={duration || 0}
        aria-valuenow={currentTime}
      >
        <div className={`relative w-full ${railHeight} rounded-full bg-white/15`}>
          <div
            className={`absolute left-0 top-0 ${railHeight} rounded-full bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.6)]`}
            style={{ width: `${ratio * 100}%` }}
          />
          <div
            className="absolute top-1/2 h-3 w-3 -translate-y-1/2 -translate-x-1/2 rounded-full bg-amber-100 opacity-0 shadow transition-opacity group-hover:opacity-100"
            style={{ left: `${ratio * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export function TimeDisplay({ currentTime, duration }: { currentTime: number; duration: number }) {
  return (
    <span className="whitespace-nowrap text-[10.5px] tabular-nums text-white/60">
      {formatTime(currentTime)} / {formatTime(duration)}
    </span>
  );
}
