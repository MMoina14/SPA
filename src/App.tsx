import { useReducer, useState } from "react";
import SearchBar from "./components/SearchBar";
import AddProjectForm from "./components/AddProjectForm";
import ProjectList from "./components/ProjectList";

export interface Project {
  id: number;
  title: string;
  description: string;
}

type Action =
  | { type: "ADD_PROJECT"; payload: Project }
  | { type: "DELETE_PROJECT"; payload: number };

function reducer(state: Project[], action: Action): Project[] {
  switch (action.type) {
    case "ADD_PROJECT":
      return [...state, action.payload];
    case "DELETE_PROJECT":
      return state.filter((p) => p.id !== action.payload);
    default:
      return state;
  }
}

export default function App() {
  const [projects, dispatch] = useReducer(reducer, [
    { id: 1, title: "Website Redesign", description: "Modern responsive redesign for client X." },
    { id: 2, title: "Brand Identity", description: "Full rebrand package for startup Y." },
  ]);

  const [searchQuery, setSearchQuery] = useState("");

  const handleAddProject = (title: string, description: string) => {
    const newProject: Project = {
      id: Date.now(),
      title,
      description,
    };
    dispatch({ type: "ADD_PROJECT", payload: newProject });
  };

  const handleDeleteProject = (id: number) => {
    dispatch({ type: "DELETE_PROJECT", payload: id });
  };

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col gap-6">
      <h1 className="text-4xl font-extrabold text-center text-purple-700">
        Creative Agency Portfolio
      </h1>

      <SearchBar onSearch={setSearchQuery} />
      <AddProjectForm onAdd={handleAddProject} />
      <ProjectList projects={filteredProjects} onDelete={handleDeleteProject} />
    </div>
  );
}

