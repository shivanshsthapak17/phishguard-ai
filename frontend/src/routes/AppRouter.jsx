import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import TextScanner from "../pages/TextScanner";
import URLScanner from "../pages/URLScanner";
import EmailScanner from "../pages/EmailScanner";
import History from "../pages/History";
import Analytics from "../pages/Analytics";
import NotFound from "../pages/NotFound";

import ProtectedRoute from "./ProtectedRoute";

export default function AppRouter() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/text-scanner"
        element={
          <ProtectedRoute>
            <TextScanner />
          </ProtectedRoute>
        }
      />

      <Route
        path="/url-scanner"
        element={
          <ProtectedRoute>
            <URLScanner />
          </ProtectedRoute>
        }
      />

      <Route
        path="/email-scanner"
        element={
          <ProtectedRoute>
            <EmailScanner />
          </ProtectedRoute>
        }
      />

      <Route
        path="/history"
        element={
          <ProtectedRoute>
            <History />
          </ProtectedRoute>
        }
      />

      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <Analytics />
          </ProtectedRoute>
        }
      />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}