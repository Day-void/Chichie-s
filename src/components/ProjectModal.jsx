import { useEffect } from "react";
import { X } from "lucide-react";
import { THEME } from "../data/content";

export const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return undefined;

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div
        onClick={onClose}
        style={{ background: "rgba(25,28,30,0.4)", backdropFilter: "blur(4px)" }}
        className="absolute inset-0"
      />
      <div
        style={{ background: THEME.surfaceLowest }}
        className="relative w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div
          style={{ borderBottom: `1px solid ${THEME.outlineVariant}`, background: THEME.surfaceLowest }}
          className="flex justify-between items-center p-6 sticky top-0 z-10"
        >
          <h3 style={{ color: THEME.onSurface }} className="text-lg font-semibold">
            {project.title} — Case Study
          </h3>
          <button
            onClick={onClose}
            style={{ color: THEME.onSurfaceVariant }}
            className="p-2 rounded-full hover:bg-black/5 transition-colors"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 md:p-10 overflow-y-auto">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-64 md:h-80 object-cover rounded-2xl mb-8"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              <section>
                <h4 style={{ color: THEME.onSurface }} className="font-bold mb-2">
                  Overview &amp; Challenge
                </h4>
                <p style={{ color: THEME.onSurfaceVariant }} className="text-sm leading-relaxed">
                  {project.overview}
                </p>
              </section>
              <section>
                <h4 style={{ color: THEME.onSurface }} className="font-bold mb-2">
                  Strategy &amp; Execution
                </h4>
                <p style={{ color: THEME.onSurfaceVariant }} className="text-sm leading-relaxed">
                  {project.strategy}
                </p>
              </section>
              <section>
                <h4 style={{ color: THEME.onSurface }} className="font-bold mb-2">
                  Outcome
                </h4>
                <p style={{ color: THEME.onSurfaceVariant }} className="text-sm leading-relaxed">
                  {project.outcome}
                </p>
              </section>
            </div>
            <div style={{ background: THEME.surfaceLow }} className="p-6 rounded-2xl h-fit space-y-5">
              <div>
                <h5 style={{ color: THEME.onSurface }} className="text-xs font-semibold mb-1">
                  Role
                </h5>
                <p style={{ color: THEME.onSurfaceVariant }} className="text-sm">
                  {project.role}
                </p>
              </div>
              <div>
                <h5 style={{ color: THEME.onSurface }} className="text-xs font-semibold mb-1">
                  Timeline
                </h5>
                <p style={{ color: THEME.onSurfaceVariant }} className="text-sm">
                  {project.timeline}
                </p>
              </div>
              <div>
                <h5 style={{ color: THEME.onSurface }} className="text-xs font-semibold mb-2">
                  Tools &amp; Tech
                </h5>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      style={{ background: "rgba(0,87,194,0.1)", color: THEME.primary }}
                      className="px-3 py-1 rounded-md text-[10px] font-semibold"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
