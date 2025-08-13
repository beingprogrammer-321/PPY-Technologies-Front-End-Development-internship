"use client";
import useDarkMode from "../hooks/useDarkMode";

export default function Navbar() {
  const [theme, setTheme] = useDarkMode();
  const menuItems = [
    "CRM", "Utilities", "Insurance", "Assets", "Mutual", "Research",
    "Transact Online", "Goal GPS", "Financial Planning", "Wealth Report", "Other"
  ];

  return (
    <nav className="bg-white dark:bg-gray-800 shadow p-4 flex items-center justify-between">
      <ul className="flex flex-wrap gap-4 text-sm font-semibold">
        {menuItems.map(item => (
          <li key={item} className="cursor-pointer hover:text-blue-500">{item}</li>
        ))}
      </ul>
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
      >
        {theme === "dark" ? "Light" : "Dark"} Mode
      </button>
    </nav>
  );
}