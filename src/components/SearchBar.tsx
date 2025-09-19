interface SearchBarProps {
  onSearch: (value: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Search projects..."
      onChange={(e) => onSearch(e.target.value)}
      className="w-full md:w-1/2 mx-auto block px-4 py-2 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
    />
  );
}
