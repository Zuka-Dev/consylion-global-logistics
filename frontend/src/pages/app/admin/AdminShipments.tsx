import { useEffect, useRef, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { adminService } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { ClipboardList, Radar, X, Loader2, Download, Upload, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

const STATUS_OPTIONS = [
  "CREATED",
  "PICKED_UP",
  "IN_TRANSIT",
  "CUSTOMS",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "EXCEPTION",
];

interface AdminShipmentRow {
  id: string;
  trackingNumber: string;
  status: string;
  serviceClass: string;
  createdAt: string;
  user?: { email: string; profile?: { fullName: string } | null } | null;
  pendingEmail?: string | null;
  pendingFullName?: string | null;
}

interface ImportResult {
  imported: number;
  failed: { row: number; reason: string }[];
}

const StatusUpdateModal = ({
  shipment,
  onClose,
  onUpdated,
}: {
  shipment: AdminShipmentRow;
  onClose: () => void;
  onUpdated: () => void;
}) => {
  const [status, setStatus] = useState(shipment.status);
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    setSaving(true);
    try {
      await adminService.updateTracking({
        shipmentId: shipment.id,
        status,
        location: location || undefined,
        description: description || undefined,
      });
      toast.success("Tracking status updated — customer notified by email.");
      onUpdated();
      onClose();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Unable to update status.");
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
            <h2 className="font-heading text-xl font-bold text-navy uppercase">Update Tracking</h2>
          </div>
          <button onClick={onClose}><X size={20} /></button>
        </div>

        <div className="p-6 space-y-6">
          <p className="font-mono text-sm font-bold text-navy">{shipment.trackingNumber}</p>

          <div className="space-y-1">
            <p className="text-[9px] font-bold text-navy/70 uppercase">Status</p>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border-2 border-divider p-3 font-heading text-xs font-bold uppercase tracking-widest outline-none focus:border-gold bg-transparent"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>{s.replace(/_/g, " ")}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <p className="text-[9px] font-bold text-navy/70 uppercase">Location (optional)</p>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border-b-2 border-divider py-2 text-sm outline-none focus:border-gold bg-transparent"
            />
          </div>

          <div className="space-y-1">
            <p className="text-[9px] font-bold text-navy/70 uppercase">Description (optional)</p>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full border-2 border-divider p-3 text-sm outline-none focus:border-gold bg-transparent resize-none"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={saving}
            className="w-full bg-navy text-white py-4 font-heading text-xs font-bold uppercase tracking-[0.3em] hover:bg-gold hover:text-navy transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {saving && <Loader2 size={14} className="animate-spin" />}
            Update & Notify Customer
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const ImportResultsModal = ({ result, onClose }: { result: ImportResult; onClose: () => void }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose} className="absolute inset-0 bg-navy/90 backdrop-blur-md" />
    <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative bg-white w-full max-w-lg border border-divider shadow-2xl">
      <div className="p-6 border-b border-divider flex justify-between items-center">
        <div>
          <p className="text-gold-dark text-[10px] font-bold uppercase tracking-[0.3em] mb-1">Import Complete</p>
          <h2 className="font-heading text-xl font-bold text-navy uppercase">Results</h2>
        </div>
        <button onClick={onClose}><X size={20} /></button>
      </div>
      <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
        <p className="font-heading text-sm font-bold text-navy">
          {result.imported} shipment{result.imported === 1 ? "" : "s"} imported successfully.
        </p>
        {result.failed.length > 0 && (
          <div className="space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-red-600 flex items-center gap-2">
              <AlertTriangle size={14} /> {result.failed.length} row{result.failed.length === 1 ? "" : "s"} skipped
            </p>
            <div className="space-y-1">
              {result.failed.map((f, i) => (
                <div key={i} className="bg-red-50 border border-red-200 p-3 text-xs">
                  <span className="font-bold">Row {f.row}:</span> {f.reason}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  </div>
);

const AdminShipments = () => {
  const [shipments, setShipments] = useState<AdminShipmentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<AdminShipmentRow | null>(null);
  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState<ImportResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchShipments();
  }, []);

  const fetchShipments = async () => {
    try {
      setLoading(true);
      const res = await adminService.getAllShipments();
      setShipments(res.data?.data || res.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Unable to load shipments.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadTemplate = async () => {
    try {
      const res = await adminService.downloadImportTemplate();
      const blobUrl = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = "shipment-import-template.xlsx";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error(err);
      toast.error("Unable to download the template.");
    }
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImporting(true);
    try {
      const res = await adminService.importShipments(file);
      const result = res.data?.data || res.data;
      setImportResult(result);
      await fetchShipments();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Unable to import the file.");
    } finally {
      setImporting(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-divider pb-8">
          <div>
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold-dark mb-2">Admin Console</p>
            <h1 className="font-heading text-4xl font-bold text-navy uppercase flex items-center gap-4">
              <ClipboardList className="text-gold" size={32} /> All Shipments
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleDownloadTemplate}
              className="bg-white border border-divider text-navy px-5 py-3 font-heading text-[10px] font-bold uppercase tracking-widest hover:border-gold transition-all flex items-center gap-2"
            >
              <Download size={14} /> Download Template
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={importing}
              className="bg-navy text-white px-5 py-3 font-heading text-[10px] font-bold uppercase tracking-widest hover:bg-gold hover:text-navy transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {importing ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
              Import Shipments
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileSelected}
              className="hidden"
            />
          </div>
        </div>

        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center gap-4">
            <Radar className="text-gold animate-spin" size={32} />
            <p className="font-heading text-[10px] tracking-[0.5em] text-navy/60">LOADING GLOBAL REGISTRY...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-px bg-divider border border-divider">
            {shipments.length > 0 ? (
              shipments.map((s, index) => (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  key={s.id}
                  onClick={() => setSelected(s)}
                  className="bg-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:bg-ivory/50 cursor-pointer transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-6 lg:gap-12">
                    <div>
                      <p className="text-[9px] uppercase font-bold tracking-widest text-navy/60 mb-1">Tracking</p>
                      <p className="font-mono text-sm font-bold text-navy uppercase">{s.trackingNumber}</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase font-bold tracking-widest text-navy/60 mb-1">Customer</p>
                      {s.user ? (
                        <p className="font-body text-xs text-charcoal">{s.user.profile?.fullName || s.user.email}</p>
                      ) : (
                        <div>
                          <p className="font-body text-xs text-charcoal">{s.pendingFullName || s.pendingEmail}</p>
                          <span className="inline-block mt-1 px-2 py-0.5 text-[8px] font-bold uppercase tracking-widest border border-amber-300 text-amber-700 bg-amber-50">
                            Pending Registration
                          </span>
                        </div>
                      )}
                    </div>
                    <div>
                      <p className="text-[9px] uppercase font-bold tracking-widest text-navy/60 mb-1">Status</p>
                      <span className="inline-block px-3 py-1 text-[9px] font-bold tracking-[0.2em] border border-gold/40 text-gold-dark bg-gold/5">
                        {s.status}
                      </span>
                    </div>
                  </div>
                  <p className="font-body text-xs text-charcoal/60">{new Date(s.createdAt).toLocaleDateString()}</p>
                </motion.div>
              ))
            ) : (
              <div className="bg-white p-20 text-center">
                <p className="font-heading text-[10px] uppercase tracking-widest text-navy/50">No shipments in the system yet.</p>
              </div>
            )}
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <StatusUpdateModal
            shipment={selected}
            onClose={() => setSelected(null)}
            onUpdated={fetchShipments}
          />
        )}
        {importResult && (
          <ImportResultsModal result={importResult} onClose={() => setImportResult(null)} />
        )}
      </AnimatePresence>
    </AppLayout>
  );
};

export default AdminShipments;
