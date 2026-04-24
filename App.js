import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import LogWorkout from "./pages/LogWorkout";
import History from "./pages/History";
import Weight from "./pages/Weight";
import Profile from "./pages/Profile";

// ✅ NEW
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// 🔐 Check login
const isAuth = () => localStorage.getItem("isLoggedIn") === "true";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🔥 Default route */}
        <Route
          path="/"
          element={isAuth() ? <Navigate to="/dashboard" /> : <Navigate to="/login" />}
        />

        {/* ✅ Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* 🔒 Protected routes */}
        <Route
          path="/dashboard"
          element={isAuth() ? <Dashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/workout"
          element={isAuth() ? <LogWorkout /> : <Navigate to="/login" />}
        />
        <Route
          path="/history"
          element={isAuth() ? <History /> : <Navigate to="/login" />}
        />
        <Route
          path="/weight"
          element={isAuth() ? <Weight /> : <Navigate to="/login" />}
        />
        <Route
          path="/profile"
          element={isAuth() ? <Profile /> : <Navigate to="/login" />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;