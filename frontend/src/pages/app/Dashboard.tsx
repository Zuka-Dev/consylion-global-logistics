import { useEffect, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { shipmentService, userService } from "@/lib/api";
import { motion } from "framer-motion";
import { Activity, Package, CheckCircle2, Clock, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";


const Dashboard = () => {
    const [user, setUser] = useState<any>(null);
    const [shipments, setShipments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    
    const navigate = useNavigate();
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [userRes, shipmentRes] = await Promise.all([
          userService.getProfile(),
          shipmentService.getAll(),
        ]);
        setUser(userRes.data.data || userRes.data);
        setShipments(shipmentRes.data.data || shipmentRes.data);
      } catch (error) {
        console.error("Dashboard load error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <AppLayout>
        <div className="h-[80vh] flex items-center justify-center">
          <div className="animate-pulse font-heading text-[10px] uppercase tracking-[0.5em] text-navy/70">
            Initializing Intelligence Layer...
          </div>
        </div>
      </AppLayout>
    );
  }

  const kpis = [
    { label: "Total Managed", value: shipments.length, icon: Package, color: "text-navy" },
    { label: "In Transit", value: shipments.filter(s => s.status === "IN_TRANSIT").length, icon: Activity, color: "text-gold" },
    { label: "Delivered", value: shipments.filter(s => s.status === "DELIVERED").length, icon: CheckCircle2, color: "text-green-600" },
  ];

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-12 py-6">
        
        {/* HEADER SECTION */}
        <header className="flex justify-between items-end border-b border-divider pb-8">
          <div>
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold-dark mb-2">
              Consylion Logistics OS™ // Welcome
            </p>
            <h1 className="font-heading text-4xl font-bold text-navy uppercase tracking-tight">
              {user?.profile?.fullName || "Operator"}
            </h1>
          </div>
          <div className="text-right hidden md:block">
            <p className="font-body text-[10px] text-charcoal/40 uppercase tracking-widest">System Status</p>
            <p className="font-body text-xs font-bold text-green-600 uppercase">Operational // Encrypted</p>
          </div>
        </header>

        {/* KPI GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {kpis.map((kpi, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-divider p-8 flex justify-between items-start group hover:border-gold transition-all"
            >
              <div>
                <p className="font-body text-[10px] font-bold uppercase tracking-widest text-charcoal/40 mb-4">{kpi.label}</p>
                <h2 className="font-heading text-4xl font-bold text-navy">{kpi.value}</h2>
              </div>
              <kpi.icon className={`${kpi.color} opacity-20 group-hover:opacity-100 transition-opacity`} size={24} />
            </motion.div>
          ))}
        </div>

        {/* RECENT SHIPMENTS TABLE */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="font-heading text-sm font-bold uppercase tracking-widest text-navy">Live Shipment Registry</h2>
                      <button className="text-[10px] font-bold uppercase tracking-widest text-gold-dark hover:text-navy transition-colors flex items-center gap-2"
                      onClick={()=>navigate("/app/shipments")}>
              View All Registry <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="bg-white border border-divider overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-ivory/50 border-b border-divider">
                  <th className="p-6 font-heading text-[10px] uppercase tracking-widest text-navy/70">Tracking ID</th>
                  <th className="p-6 font-heading text-[10px] uppercase tracking-widest text-navy/70">Status</th>
                  <th className="p-6 font-heading text-[10px] uppercase tracking-widest text-navy/70">Manifest Date</th>
                  <th className="p-6"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-divider font-body text-sm">
                {shipments.slice(0, 8).map((shipment) => (
                  <tr key={shipment.id} className="hover:bg-ivory/30 transition-colors group">
                    <td className="p-6 font-mono font-bold text-navy tracking-tighter">
                      {shipment.trackingNumber || "CSN-88291-XX"}
                    </td>
                    <td className="p-6">
                      <span className={`px-3 py-1 text-[9px] font-bold uppercase tracking-widest border ${
                        shipment.status === "DELIVERED" ? "border-green-200 text-green-700 bg-green-50" : "border-gold/30 text-gold-dark bg-gold/5"
                      }`}>
                        {shipment.status}
                      </span>
                    </td>
                    <td className="p-6 text-charcoal/50">
                      {new Date(shipment.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                    </td>
                    <td className="p-6 text-right">
                            <button className="opacity-0 group-hover:opacity-100 transition-opacity text-navy"
                                onClick={() => navigate(`/app/shipments/${shipment.id}`)}
                            >
                        <ArrowUpRight size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {shipments.length === 0 && (
              <div className="p-20 text-center text-charcoal/30 font-body text-sm italic">
                No active records found in registry.
              </div>
            )}
          </div>
        </div>

      </div>
    </AppLayout>
  );
};

export default Dashboard;