import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { THEME } from "../data/content";

export const ProjectCard = ({ project, onOpen }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: THEME.surfaceLowest,
        boxShadow: hovered
          ? "0 15px 40px rgba(8,26,51,0.08)"
          : "0 10px 30px rgba(8,26,51,0.04)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
      }}
      className="rounded-3xl overflow-hidden flex flex-col transition-all duration-300"
    >
      <div style={{ background: THEME.surfaceLow }} className="aspect-[4/3] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          style={{ transform: hovered ? "scale(1.05)" : "scale(1)" }}
          className="w-full h-full object-cover transition-transform duration-500"
        />
      </div>
      <div className="p-8 flex flex-col flex-grow">
        <div className="mb-4">
          <span
            style={{ background: "rgba(0,110,242,0.1)", color: THEME.primary }}
            className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide mb-2"
          >
            {project.category}
          </span>
          <h3 style={{ color: THEME.onSurface }} className="text-xl font-semibold">
            {project.title}
          </h3>
        </div>
        <p style={{ color: THEME.onSurfaceVariant }} className="text-sm mb-8 flex-grow leading-relaxed">
          {project.description}
        </p>
        <button
          onClick={() => onOpen(project)}
          style={{ color: THEME.primary }}
          className="flex items-center text-xs font-semibold tracking-wide uppercase w-fit group"
        >
          View Project
          <ArrowRight size={14} className="ml-1 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};
