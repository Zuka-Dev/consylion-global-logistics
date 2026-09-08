import { Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Package, Search, Receipt, Settings, LogOut, Shield, Calculator, ClipboardList, BarChart3, DollarSign } from "lucide-react";
import { toast } from "sonner";
import logo from "../../assets/minilogo.png";
import { useCurrentUser } from "@/hooks/useCurrentUser";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAdmin } = useCurrentUser();

  const navItems = [
    { name: "Dashboard", path: "/app/dashboard", icon: LayoutDashboard },
    { name: "Get a Quote", path: "/app/quote", icon: Calculator },
    { name: "Shipments", path: "/app/shipments", icon: Package },
    { name: "Track", path: "/app/track", icon: Search },
    { name: "Invoices", path: "/app/invoices", icon: Receipt },
    { name: "Settings", path: "/app/settings", icon: Settings },
  ];

  const adminNavItems = [
    { name: "Overview", path: "/app/admin", icon: BarChart3 },
    { name: "All Shipments", path: "/app/admin/shipments", icon: ClipboardList },
    { name: "Rate Cards", path: "/app/admin/rates", icon: DollarSign },
  ];

  const handleLogout = () => {
    localStorage.removeItem("consylion_token");
    toast.info("Session terminated safely.");
    navigate("/app/login");
  };

  return (
    <div className="w-72 h-full flex-shrink-0 bg-navy text-white flex flex-col border-r border-white/5 overflow-y-auto">
      {/* BRANDING */}
      <div className="p-8 border-b border-white/5 flex items-center justify-start gap-3">
              <Link to="/" className="flex items-center gap-3 group">
                  <div className="bg-white justify-center items-center"> 
            <img src={logo} alt="Consylion" className="w-10 transition-opacity group-hover:opacity-80" />
                  </div>
          </Link>
        <p className="text-[11px] uppercase tracking-[0.3em] text-gold mt-4">Logistics OS v1.0</p>
      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 p-6 space-y-2">
        {navItems.map((item) => { 
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-4 transition-all duration-300 group border-l-2 ${
                isActive 
                ? "bg-white/5 border-gold text-gold" 
                : "border-transparent text-white/40 hover:bg-white/[0.02] hover:text-white"
              }`}
            >
              <item.icon size={18} strokeWidth={isActive ? 2 : 1.5} />
              <span className="font-heading text-[10px] font-bold uppercase tracking-widest">
                {item.name}
              </span>
            </Link>
          );
        })}

        {isAdmin && (
          <>
            <p className="px-4 pt-6 pb-2 text-[9px] font-bold uppercase tracking-[0.3em] text-gold/60">
              Admin
            </p>
            {adminNavItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-4 px-4 py-4 transition-all duration-300 group border-l-2 ${
                    isActive
                      ? "bg-white/5 border-gold text-gold"
                      : "border-transparent text-white/40 hover:bg-white/[0.02] hover:text-white"
                  }`}
                >
                  <item.icon size={18} strokeWidth={isActive ? 2 : 1.5} />
                  <span className="font-heading text-[10px] font-bold uppercase tracking-widest">
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </>
        )}
      </nav>

      {/* LOGOUT */}
      <div className="p-6 border-t border-white/5">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-4 py-4 text-white/40 hover:text-red-400 transition-colors group"
        >
          <LogOut size={18} strokeWidth={1.5} />
          <span className="font-heading text-[10px] font-bold uppercase tracking-widest">
            Log Out
          </span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;