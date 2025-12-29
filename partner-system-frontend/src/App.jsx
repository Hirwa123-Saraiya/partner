import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./auth/Login";
import RegisterAdmin from "./auth/RegisterAdmin";
import RegisterPartner from "./auth/RegisterPartner";
import ProtectedRoute from "./auth/ProtectedRoute";
import AdminDashboard from "./admin/AdminDashboard";
import PartnerDashboard from "./partner/PartnerDashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="Admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/partner"
          element={
            <ProtectedRoute role="Partner">
              <PartnerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/register/admin"
          element={
            <RegisterAdmin />
          }
        />

        <Route
          path="/register/partner"
          element={
            <RegisterPartner />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}