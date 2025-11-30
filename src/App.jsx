import React from "react";
// import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import VisionPanel from "./pages/VisionPanel";
import DoctorPanel from "./pages/DoctorPanel";
import "./index.css";
import { useLocation } from "react-router";

// eslint-disable-next-line react-refresh/only-export-components
function App() {
  const location = useLocation();

  console.log(location.pathname, "location.pathname");
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white shadow px-6 py-4 flex items-center gap-6">
        <Link
          to="/"
          className={`px-3 py-2 rounded-lg font-semibold transition 
                hover:bg-blue-100 hover:text-blue-700 
                ${
                  location.pathname === "/"
                    ? "bg-blue-600 text-white shadow"
                    : "text-slate-700"
                }`}
        >
          Vision Center
        </Link>

        <Link
          to="/doctor"
          className={`px-3 py-2 rounded-lg font-semibold transition 
                hover:bg-blue-100 hover:text-blue-700
                ${
                  location.pathname === "/doctor"
                    ? "bg-blue-600 text-white shadow"
                    : "text-slate-700"
                }`}
        >
          Doctor Panel
        </Link>
      </nav>

      <main className="p-6">
        <Routes>
          <Route path="/" element={<VisionPanel />} />
          <Route path="/doctor" element={<DoctorPanel />} />
        </Routes>
      </main>
    </div>
  );
}

// createRoot(document.getElementById("root")).render(<App />);
export default App;
