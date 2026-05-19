import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const token = localStorage.getItem("consylion_token");

  if (!token) {
    return <Navigate to="/app/auth" replace />;
  }

  return children;
};

export default ProtectedRoute;