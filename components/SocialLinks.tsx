// Placeholder hrefs — swap in your real profiles.
const links = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "X", href: "https://x.com" },
];

export function SocialLinks() {
  return (
    <div className="flex items-center gap-4 text-[11px] text-white/60">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noreferrer"
          className="transition hover:text-white"
        >
          {l.label}
        </a>
      ))}
    </div>
  );
}
