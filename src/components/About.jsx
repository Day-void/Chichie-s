import { THEME } from "../data/content";

export const About = ({ heading, paragraphs }) => {
  return (
    <section id="about" style={{ background: THEME.surfaceLow }} className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 md:px-10 flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1 w-full order-2 md:order-1">
          <div
            style={{ background: THEME.surfaceLowest, boxShadow: "0 10px 30px rgba(8,26,51,0.06)" }}
            className="w-full aspect-[4/3] rounded-3xl flex items-center justify-center p-10"
          >
            <svg viewBox="0 0 220 160" className="w-full h-full">
              <rect x="80" y="60" width="60" height="60" rx="10" fill={THEME.secondaryContainer} />
              <circle cx="50" cy="50" r="22" fill={THEME.primary} opacity="0.85" />
              <circle cx="170" cy="50" r="22" fill={THEME.primaryContainer} opacity="0.85" />
              <circle cx="110" cy="130" r="22" fill={THEME.navy} opacity="0.85" />
              <line x1="50" y1="50" x2="110" y2="90" stroke={THEME.outlineVariant} strokeWidth="2" />
              <line x1="170" y1="50" x2="110" y2="90" stroke={THEME.outlineVariant} strokeWidth="2" />
              <line x1="110" y1="130" x2="110" y2="90" stroke={THEME.outlineVariant} strokeWidth="2" />
            </svg>
          </div>
        </div>
        <div className="flex-1 order-1 md:order-2 space-y-6">
          <h2 style={{ color: THEME.onSurface }} className="text-2xl md:text-3xl font-semibold">
            {heading}
          </h2>
          <div style={{ color: THEME.onSurfaceVariant }} className="space-y-4 leading-relaxed">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
