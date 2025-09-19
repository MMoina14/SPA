import type { Project } from "../App";

interface ProjectCardProps {
  project: Project;
  onDelete: (id: number) => void;
}

export default function ProjectCard({ project, onDelete }: ProjectCardProps) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 flex flex-col justify-between hover:shadow-lg transition">
      <div>
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <p className="text-gray-600 mt-2">{project.description}</p>
      </div>
      <button
        onClick={() => onDelete(project.id)}
        className="mt-4 bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
      >
        Delete
      </button>
    </div>
  );
}



