export default function Navbar({ role, setRole, darkMode, setDarkMode }) {
  return (
    <div className="flex justify-between p-4 bg-blue-600 text-white">
      <h1 className="text-xl font-bold">Finance Dashboard</h1>

      <div className="flex gap-3 items-center">
        
        {/* ✅ Role Switch */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}   // ✅ FIXED
          className="text-black p-1 rounded"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        {/* Dark Mode */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-black text-white px-3 py-1 rounded"
        >
          {darkMode ? "Light" : "Dark"}
        </button>

      </div>
    </div>
  );
}