import { THEME } from "../data/content";
import { ProjectCard } from "./ProjectCard";

export const ProjectsSection = ({ heading, description, projects, onOpenProject }) => {
  return (
    <section id="work" className="max-w-6xl mx-auto px-5 md:px-10 py-20 md:py-28">
      <div className="mb-14">
        <h2 style={{ color: THEME.onSurface }} className="text-2xl md:text-3xl font-semibold mb-4">
          {heading}
        </h2>
        <p style={{ color: THEME.onSurfaceVariant }} className="text-lg max-w-2xl">
          {description}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={onOpenProject} />
        ))}
      </div>
    </section>
  );
};
