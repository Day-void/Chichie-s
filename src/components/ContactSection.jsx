import { THEME } from "../data/content";
import { ContactForm } from "./ContactForm";

export const ContactSection = ({ heading, description, socialLinks }) => {
  return (
    <section id="contact" style={{ background: "rgba(205,221,255,0.3)" }} className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-5 md:px-10 text-center space-y-8">
        <h2 style={{ color: THEME.onSurface }} className="text-3xl md:text-5xl font-bold">
          {heading}
        </h2>
        <p style={{ color: THEME.onSurfaceVariant }} className="text-lg">
          {description}
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-2">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: THEME.surfaceLowest,
                color: THEME.onSurface,
                border: `1px solid ${THEME.outlineVariant}`,
              }}
              className="flex items-center px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-transform hover:-translate-y-0.5"
            >
              <Icon size={15} className="mr-2" />
              {label}
            </a>
          ))}
        </div>

        <div className="pt-10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};
