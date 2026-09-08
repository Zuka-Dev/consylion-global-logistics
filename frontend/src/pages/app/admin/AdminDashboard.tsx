import { useEffect, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { adminService } from "@/lib/api";
import { BarChart3, Users, Package, DollarSign, TrendingUp, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

interface Overview {
  totalUsers: number;
  totalShipments: number;
  shipmentsByStatus: { status: string; count: number }[];
  shipmentsPerDay: { date: string; count: number }[];
  quoteConversion: { generated: number; booked: number };
  totalRevenue: number;
}

const NAVY = "#0A192F";
const GOLD = "#D4AF37";

const StatTile = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
  <div className="bg-white border border-divider p-6">
    <div className="flex items-center gap-2 text-gold mb-3">
      <Icon size={16} />
      <p className="text-[9px] font-bold uppercase tracking-widest text-navy/60">{label}</p>
    </div>
    <p className="font-heading text-3xl font-bold text-navy">{value}</p>
  </div>
);

const AdminDashboard = () => {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOverview();
  }, []);

  const fetchOverview = async () => {
    try {
      setLoading(true);
      const res = await adminService.getAnalyticsOverview();
      setOverview(res.data?.data || res.data);
    } catch (err) {
      console.error(err);
      toast.error("Unable to load analytics.");
    } finally {
      setLoading(false);
    }
  };

  const conversionRate =
    overview && overview.quoteConversion.generated > 0
      ? ((overview.quoteConversion.booked / overview.quoteConversion.generated) * 100).toFixed(1)
      : "0.0";

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-12 border-b border-divider pb-8">
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold-dark mb-2">Admin Console</p>
          <h1 className="font-heading text-4xl font-bold text-navy uppercase flex items-center gap-4">
            <BarChart3 className="text-gold" size={32} /> Overview
          </h1>
        </div>

        {loading || !overview ? (
          <div className="h-64 flex items-center justify-center">
            <Loader2 className="text-gold animate-spin" size={32} />
          </div>
        ) : (
          <div className="space-y-10">
            {/* STAT TILES */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatTile icon={Users} label="Total Users" value={overview.totalUsers.toString()} />
              <StatTile icon={Package} label="Total Shipments" value={overview.totalShipments.toString()} />
              <StatTile icon={DollarSign} label="Total Revenue" value={`$${overview.totalRevenue.toFixed(2)}`} />
              <StatTile icon={TrendingUp} label="Quote Conversion" value={`${conversionRate}%`} />
            </div>

            {/* CHARTS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-divider p-6">
                <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-navy mb-6">
                  Shipments — Last 30 Days
                </h3>
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={overview.shipmentsPerDay}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                    <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 10 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="count" stroke={NAVY} strokeWidth={2} dot={{ fill: GOLD }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white border border-divider p-6">
                <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-navy mb-6">
                  Shipments by Status
                </h3>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={overview.shipmentsByStatus}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                    <XAxis dataKey="status" tick={{ fontSize: 9 }} interval={0} angle={-20} textAnchor="end" height={60} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 10 }} />
                    <Tooltip />
                    <Bar dataKey="count" fill={GOLD} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default AdminDashboard;
