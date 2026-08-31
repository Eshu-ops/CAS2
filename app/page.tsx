import { Clock } from "@/components/Clock";
import { ListenerCount } from "@/components/ListenerCount";
import { SocialLinks } from "@/components/SocialLinks";
import { PlayerShell } from "@/components/PlayerShell";
import { CrisisFooter } from "@/components/CrisisFooter";

const GRAIN_SVG = `<svg xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>`;

export default function Page() {
  return (
    <main className="relative flex min-h-dvh flex-1 flex-col items-center justify-between overflow-hidden">
      {/* Background */}
      <div className="hero-bg fixed inset-0 -z-20 bg-cover bg-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/80" />
      </div>

      {/* Grain */}
      <div
        className="fixed inset-0 -z-10 opacity-30 mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml;utf8,${GRAIN_SVG}")` }}
      />

      {/* Top row */}
      <div className="flex w-full items-start justify-between px-[max(1rem,env(safe-area-inset-left))] pt-[max(1rem,env(safe-area-inset-top))] pr-[max(1rem,env(safe-area-inset-right))]">
        <Clock />
        <ListenerCount />
        <SocialLinks />
      </div>

      {/* Player + crisis footer, grouped so justify-between keeps this as one bottom cluster */}
      <div className="flex w-full flex-col items-center px-[max(1rem,env(safe-area-inset-left))] pb-[max(1rem,env(safe-area-inset-bottom))]">
        <PlayerShell />
        <CrisisFooter />
      </div>
    </main>
  );
}
