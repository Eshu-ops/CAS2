"use client";

type TransportProps = {
  isPlaying: boolean;
  onPrev: () => void;
  onPlayPause: () => void;
  onNext: () => void;
  size: "desktop" | "mobile";
};

// Module scope: identity is stable across parent re-renders.
export function Transport({ isPlaying, onPrev, onPlayPause, onNext, size }: TransportProps) {
  const btn =
    size === "desktop"
      ? "flex h-8 w-8 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
      : "flex h-11 w-11 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white";

  const playBtn =
    size === "desktop"
      ? "flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-b from-amber-300 to-amber-500 text-black shadow-[0_4px_16px_rgba(252,211,77,0.45)] ring-1 ring-white/25 transition active:scale-95"
      : "flex h-[52px] w-[52px] items-center justify-center rounded-full bg-gradient-to-b from-amber-300 to-amber-500 text-black shadow-[0_6px_20px_rgba(252,211,77,0.5)] ring-1 ring-white/25 transition active:scale-95";

  return (
    <div className="flex items-center gap-1">
      <button aria-label="Previous track" onClick={onPrev} className={btn}>
        <PrevIcon />
      </button>
      <button aria-label={isPlaying ? "Pause" : "Play"} onClick={onPlayPause} className={playBtn}>
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>
      <button aria-label="Next track" onClick={onNext} className={btn}>
        <NextIcon />
      </button>
    </div>
  );
}

type VinylProps = {
  elementId: string;
  isPlaying: boolean;
  size: number;
};

// The visible YouTube iframe *is* the artwork — required so the player is
// never hidden (YouTube policy) and so there's never a downloaded/re-hosted
// thumbnail to worry about. It spins as a whole; the iframe content spins
// with it since it's the direct child being rotated.
export function Vinyl({ elementId, isPlaying, size }: VinylProps) {
  return (
    <div
      className="relative shrink-0 self-start overflow-hidden rounded-full bg-black ring-1 ring-white/10"
      style={{ width: size, height: size }}
    >
      <div
        className="h-full w-full origin-center [animation:spin_8s_linear_infinite]"
        style={{ animationPlayState: isPlaying ? "running" : "paused" }}
      >
        {/* Scaled up so the rectangular video fills the circular crop. */}
        <div
          id={elementId}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2"
        />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/70 ring-2 ring-white/40" />
    </div>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-4 w-4">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
  );
}
function PrevIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M6 6h2v12H6zM20 6v12l-10-6z" />
    </svg>
  );
}
function NextIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M16 6h2v12h-2zM4 6l10 6-10 6z" />
    </svg>
  );
}
