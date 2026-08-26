import { THEME } from "../data/content";

export const Hero = ({ headline, description }) => {
  return (
    <section className="max-w-6xl mx-auto px-5 md:px-10 pt-32 pb-20 md:pt-40 md:pb-28 flex flex-col-reverse md:flex-row items-center gap-12">
      <div className="flex-1 space-y-6">
        <h1
          style={{ color: THEME.onSurface, letterSpacing: "-0.02em" }}
          className="text-4xl md:text-6xl font-bold leading-tight"
        >
          {headline}
        </h1>
        <p
          style={{ color: THEME.onSurfaceVariant }}
          className="text-lg md:text-xl leading-relaxed max-w-xl"
        >
          {description}
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href="#work"
            style={{ background: THEME.navy, color: "#ffffff" }}
            className="px-7 py-3 rounded-full text-xs font-semibold tracking-wide uppercase transition-transform hover:-translate-y-0.5"
          >
            View My Projects
          </a>
          <a
            href="#contact"
            style={{
              background: THEME.surfaceLow,
              color: THEME.onSurfaceVariant,
              border: `1px solid ${THEME.outlineVariant}`,
            }}
            className="px-7 py-3 rounded-full text-xs font-semibold tracking-wide uppercase transition-transform hover:-translate-y-0.5"
          >
            Let's Connect
          </a>
        </div>
      </div>

      <div className="flex-1 w-full flex justify-center">
        <div
          style={{ background: "rgba(205, 221, 255, 0.3)" }}
          className="relative w-full max-w-md aspect-square rounded-3xl flex items-center justify-center p-10"
        >
          <div
            style={{ color: THEME.primary }}
            className="w-full h-full flex items-center justify-center text-center"
          >
            <svg viewBox="0 0 200 200" className="w-full h-full opacity-80">
              <circle cx="60" cy="70" r="6" fill={THEME.primary} />
              <circle cx="140" cy="50" r="6" fill={THEME.primaryContainer} />
              <circle cx="150" cy="130" r="6" fill={THEME.primary} />
              <circle cx="50" cy="140" r="6" fill={THEME.primaryContainer} />
              <circle cx="100" cy="100" r="10" fill={THEME.navy} />
              <line x1="60" y1="70" x2="100" y2="100" stroke={THEME.outlineVariant} strokeWidth="2" />
              <line x1="140" y1="50" x2="100" y2="100" stroke={THEME.outlineVariant} strokeWidth="2" />
              <line x1="150" y1="130" x2="100" y2="100" stroke={THEME.outlineVariant} strokeWidth="2" />
              <line x1="50" y1="140" x2="100" y2="100" stroke={THEME.outlineVariant} strokeWidth="2" />
              <path d="M30 160 L60 120 L90 140 L130 90 L170 100" fill="none" stroke={THEME.primary} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
