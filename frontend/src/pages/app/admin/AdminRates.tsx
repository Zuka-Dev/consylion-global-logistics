import { useEffect, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { adminService } from "@/lib/api";
import { DollarSign, Loader2, Radar } from "lucide-react";
import { toast } from "sonner";

interface RateCardRow {
  id: string;
  serviceTier: string;
  ratePerKg: number;
  minCharge: number;
  fuelSurchargePct: number;
  estimatedTransitDaysMin: number;
  estimatedTransitDaysMax: number;
  isActive: boolean;
  originZone: { code: string };
  destinationZone: { code: string };
}

const AdminRates = () => {
  const [rateCards, setRateCards] = useState<RateCardRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);

  useEffect(() => {
    fetchRateCards();
  }, []);

  const fetchRateCards = async () => {
    try {
      setLoading(true);
      const res = await adminService.getRateCards();
      setRateCards(res.data?.data || res.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Unable to load rate cards.");
    } finally {
      setLoading(false);
    }
  };

  const updateField = (id: string, field: keyof RateCardRow, value: number | boolean) => {
    setRateCards((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const handleSave = async (row: RateCardRow) => {
    setSavingId(row.id);
    try {
      await adminService.updateRateCard(row.id, {
        ratePerKg: row.ratePerKg,
        minCharge: row.minCharge,
        fuelSurchargePct: row.fuelSurchargePct,
        estimatedTransitDaysMin: row.estimatedTransitDaysMin,
        estimatedTransitDaysMax: row.estimatedTransitDaysMax,
        isActive: row.isActive,
      });
      toast.success("Rate card updated.");
    } catch (err) {
      console.error(err);
      toast.error("Unable to save this rate card.");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-12 border-b border-divider pb-8">
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold-dark mb-2">Admin Console</p>
          <h1 className="font-heading text-4xl font-bold text-navy uppercase flex items-center gap-4">
            <DollarSign className="text-gold" size={32} /> Rate Cards
          </h1>
        </div>

        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center gap-4">
            <Radar className="text-gold animate-spin" size={32} />
            <p className="font-heading text-[10px] tracking-[0.5em] text-navy/60">LOADING RATE TABLES...</p>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white border border-divider">
            <table className="w-full text-sm min-w-[900px]">
              <thead>
                <tr className="bg-navy text-white text-[9px] uppercase tracking-widest">
                  <th className="text-left p-4">Lane</th>
                  <th className="text-left p-4">Tier</th>
                  <th className="text-left p-4">Rate/kg</th>
                  <th className="text-left p-4">Min Charge</th>
                  <th className="text-left p-4">Fuel %</th>
                  <th className="text-left p-4">Transit (days)</th>
                  <th className="text-left p-4">Active</th>
                  <th className="text-left p-4"></th>
                </tr>
              </thead>
              <tbody>
                {rateCards.map((row) => (
                  <tr key={row.id} className="border-t border-divider">
                    <td className="p-4 font-mono text-xs font-bold text-navy">
                      {row.originZone.code} → {row.destinationZone.code}
                    </td>
                    <td className="p-4 font-heading text-xs font-bold uppercase text-navy">
                      {row.serviceTier.replace(/_/g, " ")}
                    </td>
                    <td className="p-4">
                      <input
                        type="number"
                        step="0.01"
                        value={row.ratePerKg}
                        onChange={(e) => updateField(row.id, "ratePerKg", Number(e.target.value))}
                        className="w-20 border-b border-divider bg-transparent outline-none focus:border-gold font-mono text-xs"
                      />
                    </td>
                    <td className="p-4">
                      <input
                        type="number"
                        step="0.01"
                        value={row.minCharge}
                        onChange={(e) => updateField(row.id, "minCharge", Number(e.target.value))}
                        className="w-20 border-b border-divider bg-transparent outline-none focus:border-gold font-mono text-xs"
                      />
                    </td>
                    <td className="p-4">
                      <input
                        type="number"
                        step="0.01"
                        min={0}
                        max={1}
                        value={row.fuelSurchargePct}
                        onChange={(e) => updateField(row.id, "fuelSurchargePct", Number(e.target.value))}
                        className="w-16 border-b border-divider bg-transparent outline-none focus:border-gold font-mono text-xs"
                      />
                    </td>
                    <td className="p-4 flex items-center gap-2">
                      <input
                        type="number"
                        value={row.estimatedTransitDaysMin}
                        onChange={(e) => updateField(row.id, "estimatedTransitDaysMin", Number(e.target.value))}
                        className="w-12 border-b border-divider bg-transparent outline-none focus:border-gold font-mono text-xs"
                      />
                      <span className="text-navy/40">-</span>
                      <input
                        type="number"
                        value={row.estimatedTransitDaysMax}
                        onChange={(e) => updateField(row.id, "estimatedTransitDaysMax", Number(e.target.value))}
                        className="w-12 border-b border-divider bg-transparent outline-none focus:border-gold font-mono text-xs"
                      />
                    </td>
                    <td className="p-4">
                      <input
                        type="checkbox"
                        checked={row.isActive}
                        onChange={(e) => updateField(row.id, "isActive", e.target.checked)}
                        className="w-4 h-4 accent-gold"
                      />
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => handleSave(row)}
                        disabled={savingId === row.id}
                        className="bg-navy text-white px-4 py-2 font-heading text-[9px] font-bold uppercase tracking-widest hover:bg-gold hover:text-navy transition-all disabled:opacity-50 flex items-center gap-2"
                      >
                        {savingId === row.id && <Loader2 size={12} className="animate-spin" />}
                        Save
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default AdminRates;
