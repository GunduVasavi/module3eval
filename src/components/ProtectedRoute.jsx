import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const auth = JSON.parse(localStorage.getItem("auth"));

  if (!auth?.isAuth) return <Navigate to="/" />;

  if (role && auth.role !== role) return <Navigate to="/" />;

  return children;
}