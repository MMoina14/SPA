import type { Project } from "../App";
import ProjectCard from "./ProjectCard";

interface ProjectListProps {
  projects: Project[];
  onDelete: (id: number) => void;
}

export default function ProjectList({ projects, onDelete }: ProjectListProps) {
  if (projects.length === 0)
    return <p className="text-center text-gray-500">No projects found.</p>;

  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} onDelete={onDelete} />
      ))}
    </div>
  );
}

