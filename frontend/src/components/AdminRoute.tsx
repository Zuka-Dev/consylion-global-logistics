import { Navigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useCurrentUser } from "@/hooks/useCurrentUser";

const AdminRoute = ({ children }: { children: JSX.Element }) => {
  const token = localStorage.getItem("consylion_token");

  if (!token) {
    return <Navigate to="/app/auth" replace />;
  }

  const { user, isLoading, isAdmin } = useCurrentUser();

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-ivory/40">
        <Loader2 className="text-gold animate-spin" size={32} />
      </div>
    );
  }

  if (!user || !isAdmin) {
    return <Navigate to="/app/dashboard" replace />;
  }

  return children;
};

export default AdminRoute;
