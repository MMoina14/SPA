import { useState } from "react";

interface AddProjectFormProps {
  onAdd: (title: string, description: string) => void;
}

export default function AddProjectForm({ onAdd }: AddProjectFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title, description);
    setTitle("");
    setDescription("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-xl p-4 flex flex-col gap-3 max-w-md mx-auto"
    >
      <input
        type="text"
        value={title}
        placeholder="Project Title"
        onChange={(e) => setTitle(e.target.value)}
        className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-400"
      />
      <textarea
        value={description}
        placeholder="Project Description"
        onChange={(e) => setDescription(e.target.value)}
        className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-400"
      />
      <button
        type="submit"
        className="bg-purple-600 text-white rounded-lg py-2 hover:bg-purple-700 transition"
      >
        Add Project
      </button>
    </form>
  );
}
