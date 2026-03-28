import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const loc = useLocation();

  if (loading) {
    return <div style={{ padding: "40px" }}>Loading...</div>;
  }

  if (!user) {
    const redirect = encodeURIComponent(loc.pathname + (loc.search || ""));
    return <Navigate to={`/login?redirect=${redirect}`} replace />;
  }

  return children;
}