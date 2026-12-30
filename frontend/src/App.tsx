// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import SiteLayout from "./components/layout/SiteLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Tour from "./pages/Tour";

import Dashboard from "./features/dashboard/Dashboard";
import AuthPage from "./features/auth/AuthPage";
import { useAuth } from "./features/auth/context";

export default function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route element={<SiteLayout />}>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/tour" element={<Tour />} />
        <Route path="/login" element={<AuthPage key="login" mode="login" />} />
        <Route path="/signup" element={<AuthPage key="signup" mode="signup" />} />
        <Route
          path="/dashboard"
          element={user ? <Dashboard key={user.id} user={user} /> : <Navigate to="/login" replace />}
        />
      </Route>
    </Routes>
  );
}