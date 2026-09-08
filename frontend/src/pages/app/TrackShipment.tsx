import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { shipmentService } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Radar, ShieldCheck, MapPin, ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";

const TrackShipment = () => {
  const [tracking, setTracking] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!tracking) return;

    setLoading(true);
    try {
      const res = await shipmentService.getByTracking(tracking);
      setResult(res.data.data || res.data);
      if (!res.data.data && !res.data) {
        toast.error("Reference ID not found in registry.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Network synchronization failure.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto py-12 px-6">
        
        {/* HEADER */}
        <div className="text-center mb-16">
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.5em] text-gold-dark mb-4">
            Global Tracking System
          </p>
          <h1 className="font-heading text-4xl font-bold text-navy uppercase tracking-tighter">
            Query Registry
          </h1>
        </div>

        {/* SEARCH TERMINAL */}
        <form onSubmit={handleTrack} className="relative mb-20 group">
          <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
            {loading ? (
              <Loader2 className="text-gold animate-spin" size={20} />
            ) : (
              <Radar className="text-navy/50 group-focus-within:text-gold transition-colors" size={20} />
            )}
          </div>
          <input
            type="text"
            value={tracking}
            onChange={(e) => setTracking(e.target.value)}
            placeholder="ENTER UNIT TRACKING REFERENCE (E.G. CSN-XXXXX)..."
            className="w-full bg-white border-2 border-divider p-8 pl-16 font-mono text-lg uppercase tracking-widest text-navy focus:border-gold outline-none transition-all placeholder:text-navy/40 placeholder:font-heading placeholder:text-sm"
          />
          <button 
            type="submit"
            disabled={loading}
            className="absolute inset-y-2 right-2 bg-navy text-white px-8 font-heading text-[10px] font-bold uppercase tracking-widest hover:bg-gold hover:text-navy transition-all disabled:opacity-50"
          >
            Execute Query
          </button>
        </form>

        {/* RESULTS MANIFEST */}
        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="border border-divider bg-white overflow-hidden"
            >
              {/* STATUS BAR */}
              <div className="bg-navy p-6 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-gold" size={18} />
                  <p className="font-heading text-[10px] font-bold text-white uppercase tracking-[0.2em]">
                    Unit Authenticated: {result.trackingNumber}
                  </p>
                </div>
                <span className="px-3 py-1 bg-gold text-navy text-[9px] font-bold uppercase tracking-widest">
                  {result.status}
                </span>
              </div>

              {/* DATA GRID */}
              <div className="p-10 space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <p className="text-[9px] font-bold text-navy/60 uppercase tracking-widest mb-2">Current Coordinates</p>
                    <div className="flex items-start gap-3">
                      <MapPin className="text-gold mt-1" size={16} />
                      <div>
                        <p className="font-heading text-lg font-bold text-navy uppercase">
                          {result.latestEvent?.location || "En Route to Destination"}
                        </p>
                        <p className="font-body text-xs text-charcoal/40 uppercase mt-1">
                          Last Scanned: {new Date(result.updatedAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="md:text-right">
                    <p className="text-[9px] font-bold text-navy/60 uppercase tracking-widest mb-2">Technical Description</p>
                    <p className="font-body text-sm text-charcoal leading-relaxed">
                      {result.latestEvent?.description || "Package is moving through the primary distribution network. No anomalies detected."}
                    </p>
                  </div>
                </div>

                {/* VISUAL PROGRESSION */}
                <div className="pt-8 border-t border-divider">
                   <div className="flex justify-between items-center group cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 border border-divider flex items-center justify-center font-mono text-xs font-bold">
                          01
                        </div>
                        <p className="font-heading text-[10px] font-bold uppercase tracking-widest text-navy">View Full Telemetry Log</p>
                      </div>
                      <ArrowRight size={18} className="text-gold group-hover:translate-x-2 transition-transform" />
                   </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* EMPTY STATE PLACEHOLDER */}
        {!result && !loading && (
          <div className="mt-20 border-t border-divider pt-12 text-center">
            <div className="inline-block p-4 bg-ivory/50 border border-divider mb-4">
              <Radar className="text-navy/40" size={32} />
            </div>
            <p className="font-heading text-[10px] uppercase tracking-[0.4em] text-navy/50">
              System idling. Awaiting valid reference ID.
            </p>
          </div>
        )}

      </div>
    </AppLayout>
  );
};

export default TrackShipment;