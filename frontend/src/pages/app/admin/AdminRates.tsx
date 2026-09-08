import { useEffect, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { adminService } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { DollarSign, Loader2, Radar, Plus, X } from "lucide-react";
import { toast } from "sonner";

const SERVICE_TIERS = ["AIR_FREIGHT", "OCEAN_FREIGHT", "EXPRESS", "STANDARD_CONSOLIDATION"];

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

interface ZoneRow {
  id: string;
  code: string;
}

interface NewRateCardModalProps {
  zones: ZoneRow[];
  onClose: () => void;
  onCreated: () => void;
}

const NewRateCardModal = ({ zones, onClose, onCreated }: NewRateCardModalProps) => {
  const [form, setForm] = useState({
    originZoneId: zones[0]?.id || "",
    destinationZoneId: zones[1]?.id || zones[0]?.id || "",
    serviceTier: SERVICE_TIERS[0],
    ratePerKg: 0,
    minCharge: 0,
    fuelSurchargePct: 0.1,
    estimatedTransitDaysMin: 1,
    estimatedTransitDaysMax: 3,
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    setSaving(true);
    try {
      await adminService.createRateCard(form);
      toast.success("Rate card created.");
      onCreated();
      onClose();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Unable to create rate card.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose} className="absolute inset-0 bg-navy/90 backdrop-blur-md" />
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative bg-white w-full max-w-lg border border-divider shadow-2xl">
        <div className="p-6 border-b border-divider flex justify-between items-center">
          <div>
            <p className="text-gold-dark text-[10px] font-bold uppercase tracking-[0.3em] mb-1">Admin Action</p>
            <h2 className="font-heading text-xl font-bold text-navy uppercase">New Rate Card</h2>
          </div>
          <button onClick={onClose}><X size={20} /></button>
        </div>

        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-[9px] font-bold text-navy/70 uppercase">Origin Zone</p>
              <select
                value={form.originZoneId}
                onChange={(e) => setForm({ ...form, originZoneId: e.target.value })}
                className="w-full border-2 border-divider p-3 font-heading text-xs font-bold uppercase tracking-widest outline-none focus:border-gold bg-transparent"
              >
                {zones.map((z) => (
                  <option key={z.id} value={z.id}>{z.code}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <p className="text-[9px] font-bold text-navy/70 uppercase">Destination Zone</p>
              <select
                value={form.destinationZoneId}
                onChange={(e) => setForm({ ...form, destinationZoneId: e.target.value })}
                className="w-full border-2 border-divider p-3 font-heading text-xs font-bold uppercase tracking-widest outline-none focus:border-gold bg-transparent"
              >
                {zones.map((z) => (
                  <option key={z.id} value={z.id}>{z.code}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-[9px] font-bold text-navy/70 uppercase">Service Tier</p>
            <select
              value={form.serviceTier}
              onChange={(e) => setForm({ ...form, serviceTier: e.target.value })}
              className="w-full border-2 border-divider p-3 font-heading text-xs font-bold uppercase tracking-widest outline-none focus:border-gold bg-transparent"
            >
              {SERVICE_TIERS.map((t) => (
                <option key={t} value={t}>{t.replace(/_/g, " ")}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-[9px] font-bold text-navy/70 uppercase">Rate / kg</p>
              <input
                type="number" step="0.01"
                value={form.ratePerKg}
                onChange={(e) => setForm({ ...form, ratePerKg: Number(e.target.value) })}
                className="w-full border-b-2 border-divider py-2 text-sm font-mono outline-none focus:border-gold bg-transparent"
              />
            </div>
            <div className="space-y-1">
              <p className="text-[9px] font-bold text-navy/70 uppercase">Min Charge</p>
              <input
                type="number" step="0.01"
                value={form.minCharge}
                onChange={(e) => setForm({ ...form, minCharge: Number(e.target.value) })}
                className="w-full border-b-2 border-divider py-2 text-sm font-mono outline-none focus:border-gold bg-transparent"
              />
            </div>
            <div className="space-y-1">
              <p className="text-[9px] font-bold text-navy/70 uppercase">Fuel Surcharge %</p>
              <input
                type="number" step="0.01" min={0} max={1}
                value={form.fuelSurchargePct}
                onChange={(e) => setForm({ ...form, fuelSurchargePct: Number(e.target.value) })}
                className="w-full border-b-2 border-divider py-2 text-sm font-mono outline-none focus:border-gold bg-transparent"
              />
            </div>
            <div className="space-y-1">
              <p className="text-[9px] font-bold text-navy/70 uppercase">Transit Days (min-max)</p>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={form.estimatedTransitDaysMin}
                  onChange={(e) => setForm({ ...form, estimatedTransitDaysMin: Number(e.target.value) })}
                  className="w-full border-b-2 border-divider py-2 text-sm font-mono outline-none focus:border-gold bg-transparent"
                />
                <span className="text-navy/40">-</span>
                <input
                  type="number"
                  value={form.estimatedTransitDaysMax}
                  onChange={(e) => setForm({ ...form, estimatedTransitDaysMax: Number(e.target.value) })}
                  className="w-full border-b-2 border-divider py-2 text-sm font-mono outline-none focus:border-gold bg-transparent"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={saving}
            className="w-full bg-navy text-white py-4 font-heading text-xs font-bold uppercase tracking-[0.3em] hover:bg-gold hover:text-navy transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {saving && <Loader2 size={14} className="animate-spin" />}
            Create Rate Card
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const AdminRates = () => {
  const [rateCards, setRateCards] = useState<RateCardRow[]>([]);
  const [zones, setZones] = useState<ZoneRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [showNewRateCard, setShowNewRateCard] = useState(false);

  useEffect(() => {
    fetchRateCards();
    fetchZones();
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

  const fetchZones = async () => {
    try {
      const res = await adminService.getZones();
      setZones(res.data?.data || res.data || []);
    } catch (err) {
      console.error(err);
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-divider pb-8">
          <div>
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold-dark mb-2">Admin Console</p>
            <h1 className="font-heading text-4xl font-bold text-navy uppercase flex items-center gap-4">
              <DollarSign className="text-gold" size={32} /> Rate Cards
            </h1>
          </div>
          <button
            onClick={() => setShowNewRateCard(true)}
            disabled={zones.length === 0}
            className="bg-navy text-white px-5 py-3 font-heading text-[10px] font-bold uppercase tracking-widest hover:bg-gold hover:text-navy transition-all flex items-center gap-2 disabled:opacity-50"
          >
            <Plus size={14} /> New Rate Card
          </button>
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

      <AnimatePresence>
        {showNewRateCard && (
          <NewRateCardModal
            zones={zones}
            onClose={() => setShowNewRateCard(false)}
            onCreated={fetchRateCards}
          />
        )}
      </AnimatePresence>
    </AppLayout>
  );
};

export default AdminRates;
