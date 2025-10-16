// src/App.jsx
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import LandingPage from "./pages/LandingPage";
import BinRegister from "./pages/BinRegister";
import BinDashboard from "./pages/BinDashboard";

// ✅ Smooth scroll to top when route changes
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* 🌍 Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* 🗑️ Register New Bin Page */}
        <Route path="/register" element={<BinRegister />} />

        {/* ♻️ Bin Management Dashboard */}
        <Route path="/dashboard" element={<BinDashboard />} />
      </Routes>
    </Router>
  );
}
