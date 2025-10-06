import { Routes, Route } from "react-router-dom";
import Dashboard from "../components/Dashboard";
import Login from "../components/Login";
import Signup from "../components/Signup";
import RelativeDashboard from "../pages/RelativeDashboard";
import AdminDashboard from "../pages/AdminDashboard";
import Unauthorized from "../pages/Unauthorized";
import PrivateRoute from "../components/PrivateRoutes";

const AppRoutes = () => {
  return (
    <Routes>
      {/* 🌸 Default route → Dashboard shown first */}
      <Route path="/" element={<Dashboard />} />

      {/* 🌸 Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* 🌸 Protected Route for Relatives */}
      <Route
        path="/relative-dashboard"
        element={
          <PrivateRoute allowedRoles={["relative"]}>
            <RelativeDashboard />
          </PrivateRoute>
        }
      />

      {/* 🌸 Protected Route for Admins */}
      <Route
        path="/admin-dashboard"
        element={
          <PrivateRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </PrivateRoute>
        }
      />

      {/* 🌸 Unauthorized Access */}
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* 🌸 Catch-all */}
      <Route path="*" element={<h2>Page Not Found</h2>} />
    </Routes>
  );
};

export default AppRoutes;