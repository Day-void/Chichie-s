import { THEME } from "../data/content";

export const Footer = ({ name, year, socialLinks }) => {
  return (
    <footer style={{ background: THEME.surfaceLow }} className="py-14">
      <div className="max-w-6xl mx-auto px-5 md:px-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div style={{ color: THEME.onSurface }} className="text-lg font-bold">
          {name}
        </div>
        <div className="flex gap-6">
          {socialLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: THEME.onSurfaceVariant }}
              className="text-xs font-semibold underline underline-offset-4 opacity-80 hover:opacity-100 transition-opacity"
            >
              {label}
            </a>
          ))}
        </div>
        <div style={{ color: THEME.onSurfaceVariant }} className="text-xs">
          © {year} {name}. Built for strategy.
        </div>
      </div>
    </footer>
  );
};
