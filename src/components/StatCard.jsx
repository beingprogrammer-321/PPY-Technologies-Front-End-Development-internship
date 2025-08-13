export default function StatCard({ title, value, change }) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-4 flex flex-col">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-2xl font-bold mt-2">{value}</p>
      {change !== 0 && (
        <span className={`mt-1 text-sm ${change >= 0 ? "text-green-500" : "text-red-500"}`}>
          {change >= 0 ? "▲" : "▼"} {change}%
        </span>
      )}
      <button className="mt-4 px-3 py-1 bg-blue-500 text-white rounded">
        View Report
      </button>
    </div>
  );
}