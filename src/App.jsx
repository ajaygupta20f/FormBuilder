import { NavLink, Route, Routes } from "react-router-dom";
import FormBuilder from "./pages/FormBuilder.jsx";
import DataGrid from "./pages/DataGrid.jsx";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-xl md:text-2xl font-bold text-blue-600">React Task</h1>

        {/* Links */}
        <div className="flex gap-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-blue-100"
              }`
            }
          >
            Form Builder
          </NavLink>

          <NavLink
            to="/grid"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-blue-100"
              }`
            }
          >
            Data Grid
          </NavLink>
        </div>
      </nav>

      {/* Page Content */}
      <main className="flex-1 p-6">
        <Routes>
          <Route path="/" element={<FormBuilder />} />
          <Route path="/grid" element={<DataGrid />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-white text-center py-3 border-t text-gray-500 text-sm">
        © {new Date().getFullYear()} React Task – All rights reserved.
      </footer>
    </div>
  );
}
