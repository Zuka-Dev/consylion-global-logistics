import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { shipmentService } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowUpRight, Search, Radar } from "lucide-react";
import CreateShipmentModal from "@/components/CreateShipmentModal";

const Shipments = () => {
  const [shipments, setShipments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchShipments();
  }, []);

  const fetchShipments = async () => {
    try {
      setLoading(true);
      const res = await shipmentService.getAll();
      setShipments(res.data.data || res.data);
    } catch (err) {
      console.error("Registry Sync Failure:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-divider pb-8">
          <div>
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold-dark mb-2">Live Ledger</p>
            <h1 className="font-heading text-4xl font-bold text-navy uppercase">Shipment Registry</h1>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-navy/50 group-focus-within:text-gold transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="SEARCH REGISTRY..." 
                className="pl-10 pr-4 py-3 bg-ivory/30 border border-divider focus:border-gold outline-none font-heading text-[10px] tracking-widest w-48 md:w-64 transition-all"
              />
            </div>
            
            {/* TRIGGER MODAL */}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-navy text-white px-6 py-3 font-heading text-[10px] font-bold uppercase tracking-widest hover:bg-gold hover:text-navy transition-all flex items-center gap-2"
            >
              <Plus size={14} /> New Manifest
            </button>
          </div>
        </div>

        {/* SHIPMENT GRID */}
        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center gap-4">
            <Radar className="text-gold animate-spin" size={32} />
            <p className="font-heading text-[10px] tracking-[0.5em] text-navy/60">
              SYNCHRONIZING GLOBAL DATA...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-px bg-divider border border-divider">
            {shipments.length > 0 ? (
              shipments.map((s, index) => (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={s.id}
                  onClick={() => navigate(`/app/shipments/${s.id}`)}
                  className="bg-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between group hover:bg-ivory/50 cursor-pointer transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-8 lg:gap-16">
                    <div>
                      <p className="text-[9px] uppercase font-bold tracking-widest text-navy/60 mb-1">Tracking Reference</p>
                      <p className="font-mono text-lg font-bold text-navy group-hover:text-gold transition-colors uppercase">
                        {s.trackingNumber}
                      </p>
                    </div>

                    <div>
                      <p className="text-[9px] uppercase font-bold tracking-widest text-navy/60 mb-2">Operational Status</p>
                      <span className={`inline-block px-3 py-1 text-[9px] font-bold tracking-[0.2em] border ${
                        s.status === "DELIVERED" ? "border-green-200 text-green-700 bg-green-50" : "border-gold/40 text-gold-dark bg-gold/5"
                      }`}>
                        {s.status}
                      </span>
                    </div>

                    <div className="hidden lg:block">
                      <p className="text-[9px] uppercase font-bold tracking-widest text-navy/60 mb-1">Service Class</p>
                      <p className="font-heading text-xs font-bold text-navy uppercase">{s.serviceClass || "Standard"}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 mt-6 md:mt-0">
                    <div className="text-right">
                      <p className="text-[9px] uppercase font-bold tracking-widest text-navy/60 mb-1">Manifest Date</p>
                      <p className="font-body text-xs text-charcoal">{new Date(s.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="w-10 h-10 border border-divider flex items-center justify-center group-hover:border-gold group-hover:bg-gold group-hover:text-navy transition-all">
                      <ArrowUpRight size={16} />
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="bg-white p-20 text-center">
                <p className="font-heading text-[10px] uppercase tracking-widest text-navy/50">
                  No records found in active registry.
                </p>
              </div>
            )}
          </div>
        )}

        {/* MODAL INTEGRATION */}
        <AnimatePresence>
          {isModalOpen && (
            <CreateShipmentModal 
              onClose={() => setIsModalOpen(false)} 
              onCreated={() => {
                fetchShipments(); // Refresh list after new creation
                setIsModalOpen(false);
              }}
            />
          )}
        </AnimatePresence>
      </div>
    </AppLayout>
  );
};

export default Shipments;