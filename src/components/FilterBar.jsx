export default function FilterBar({ selected, onChange }) {
  const filters = [
    { label: "3 Days", value: "3" },
    { label: "7 Days", value: "7" },
    { label: "10 Days", value: "10" },
    { label: "30 Days", value: "30" }
  ];

  return (
    <div className="flex gap-3 mb-4">
      {filters.map(f => (
        <button
          key={f.value}
          onClick={() => onChange(f.value)}
          className={`px-4 py-2 rounded ${selected === f.value ? "bg-blue-500 text-white" : "bg-gray-200 dark:bg-gray-700"}`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}