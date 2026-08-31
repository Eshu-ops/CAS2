// components/CrisisFooter.tsx
// A quiet, always-visible line beneath the player. No card, no glass slab —
// it sits directly on the gradient wash so it never competes with the
// player for attention, but it's never hidden either.
//
// Design intent: the whole page is cold blue-black; this is the one warm
// element on it. That's the entire "signature" — warmth as the exception,
// not a banner, not a modal, not something that has to be dismissed.

export function CrisisFooter() {
  return (
    <footer
      className="
        w-full max-w-xl px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]
        pt-3 text-center
      "
    >
      <p className="text-[12.5px] leading-relaxed text-white/60">
        If tonight feels heavier than you can carry,{" "}
        <span className="text-amber-200/90">you don&rsquo;t have to carry it alone.</span>
      </p>

      <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11.5px]">
        <a
          href="tel:18005990019"
          className="font-medium text-amber-200/90 underline decoration-amber-200/30 underline-offset-2 transition-colors hover:text-amber-100"
        >
          KIRAN · 1800&#8209;599&#8209;0019
        </a>
        <span className="text-white/25">·</span>
        <a
          href="tel:14416"
          className="font-medium text-amber-200/90 underline decoration-amber-200/30 underline-offset-2 transition-colors hover:text-amber-100"
        >
          Tele&#8209;MANAS · 14416
        </a>
        <span className="text-white/25">·</span>
        <a
          href="https://findahelpline.com"
          target="_blank"
          rel="noreferrer"
          className="text-white/45 underline decoration-white/20 underline-offset-2 transition-colors hover:text-white/70"
        >
          outside India
        </a>
      </div>
    </footer>
  );
}
