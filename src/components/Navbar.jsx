import { useState } from "react";
import { X, Menu } from "lucide-react";
import { THEME } from "../data/content";

export const Navbar = ({ brandName, links, activeHref }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      style={{
        background: "rgba(247, 249, 252, 0.85)",
        borderBottom: `1px solid ${THEME.outlineVariant}`,
        backdropFilter: "blur(10px)",
      }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-10 py-4 flex items-center justify-between">
        <a
          href="#"
          style={{ color: THEME.onSurface }}
          className="text-xl font-bold tracking-tight"
        >
          {brandName}
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => {
            const isActive = link.href === activeHref;
            return (
              <a
                key={link.href}
                href={link.href}
                style={{
                  color: isActive ? THEME.primary : THEME.onSurfaceVariant,
                  borderBottom: isActive
                    ? `2px solid ${THEME.primary}`
                    : "2px solid transparent",
                }}
                className="text-sm font-medium pb-1 transition-colors hover:opacity-80"
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#contact"
            style={{ background: THEME.navy, color: "#ffffff" }}
            className="ml-2 px-5 py-2 rounded-full text-xs font-semibold tracking-wide uppercase transition-transform hover:-translate-y-0.5"
          >
            Hire Me
          </a>
        </div>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          style={{ color: THEME.onSurface }}
          className="md:hidden p-2"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          style={{ borderTop: `1px solid ${THEME.outlineVariant}` }}
          className="md:hidden flex flex-col px-5 py-4 gap-4"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{ color: THEME.onSurfaceVariant }}
              className="text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};
