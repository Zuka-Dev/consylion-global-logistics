import { useState, useEffect } from "react";
import { addressService } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { X, Navigation, Globe, Search, MapPin, Loader2 } from "lucide-react";
import axios from "axios";

const AddressModal = ({ onClose, onCreated }: any) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [form, setForm] = useState({
    street: "",
    city: "",
    state: "",
    country: "",
    postalCode: "",
    latitude: 0,
    longitude: 0,
  });

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      // Trigger search only if there is a query and no address is currently locked
      if (query.length > 2 && !form.street) {
        setIsSearching(true);
        try {
          const API_KEY = import.meta.env.VITE_TOMTOM_API_KEY;
          
          /**
           * UPDATED ENDPOINT: 
           * Switched from 'fuzzySearch' to 'search' to match working test.
           * Added 'countrySet=NG' to prioritize local results for your utility projects.
           */
          const url = `/tomtom-proxy/search/2/search/${encodeURIComponent(query)}.json`;
          
          const res = await axios.get(url, {
            params: {
              key: API_KEY,
              typeahead: true,
              limit: 5,
              countrySet: 'NG' // Prioritize Nigeria for your energy monitoring nodes
            }
          });

          setSuggestions(res.data.results || []);
        } catch (err) {
          console.error("Search failure. Ensure Vite proxy is configured and restarted:", err);
        } finally {
          setIsSearching(false);
        }
      } else {
        setSuggestions([]);
      }
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [query, form.street]);

  const handleSelectSuggestion = (s: any) => {
    setForm({
      street: s.address.freeformAddress || "",
      city: s.address.municipality || s.address.city || "",
      state: s.address.countrySubdivision || "",
      country: s.address.country || "",
      postalCode: s.address.postalCode || "",
      latitude: s.position.lat,
      longitude: s.position.lon,
    });
    setQuery(s.address.freeformAddress);
    setSuggestions([]);
  };

  const handleSubmit = async () => {
    if (!form.street) return;
    setIsSubmitting(true);
    try {
      // Integrating with your addressService for node registration
      await addressService.create({ ...form, setAsDefaultPickup: false });
      onCreated();
      onClose();
    } catch (err) {
      console.error("Node registration failure:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-navy/90 backdrop-blur-md" 
      />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="relative bg-white w-full max-w-lg border border-divider shadow-2xl flex flex-col overflow-visible"
      >
        <div className="p-6 border-b border-divider flex justify-between items-center bg-ivory/30">
          <div>
            <p className="text-[10px] font-bold text-gold uppercase tracking-[0.3em] mb-1">Node Registry</p>
            <h2 className="font-heading text-xl font-bold text-navy uppercase">Identify Address</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-navy hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-8 space-y-6">
          <div className="space-y-2 relative">
            <label className="text-[10px] font-bold text-navy/40 uppercase tracking-widest flex items-center gap-2">
              <Navigation size={12} /> Global Geo-Spatial Search
            </label>
            <div className="relative">
              <input 
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (form.street) setForm({ ...form, street: "" });
                }}
                placeholder="ENTER STREET, CITY, OR ZIP..." 
                className="w-full bg-ivory/50 border border-divider p-4 font-heading text-xs uppercase tracking-widest focus:border-gold outline-none pr-12 text-navy"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                {isSearching ? <Loader2 size={16} className="animate-spin text-gold" /> : <Search size={16} className="text-navy/20" />}
              </div>
            </div>

            <AnimatePresence>
              {suggestions.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="absolute z-[80] left-0 right-0 mt-1 bg-white border border-divider shadow-2xl max-h-52 overflow-y-auto"
                >
                  {suggestions.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectSuggestion(s)}
                      className="w-full text-left p-4 hover:bg-ivory border-b border-divider last:border-0 flex items-start gap-3 transition-colors"
                    >
                      <MapPin size={14} className="mt-1 text-gold shrink-0" />
                      <div>
                        <p className="font-heading text-[10px] font-bold text-navy uppercase tracking-wider">
                          {s.address.freeformAddress}
                        </p>
                        <p className="text-[9px] text-navy/40 uppercase">
                          {s.address.municipality || s.address.city}, {s.address.country}
                        </p>
                      </div>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-divider">
            <div className="space-y-1">
              <p className="text-[9px] font-bold text-navy/30 uppercase">City/Region</p>
              <p className="text-xs font-bold text-navy uppercase h-5 truncate">{form.city || "—"}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[9px] font-bold text-navy/30 uppercase">Country</p>
              <p className="text-xs font-bold text-navy uppercase h-5 truncate">{form.country || "—"}</p>
            </div>
          </div>
          
          <div className="bg-navy p-4 flex items-center justify-between">
            <div className="flex items-center gap-3 text-white/40">
              <Globe size={14} />
              <p className="text-[9px] font-mono tracking-[0.2em] uppercase font-bold">System Coordinates</p>
            </div>
            <p className="font-mono text-[10px] text-gold font-bold">
              {form.latitude ? `${form.latitude.toFixed(4)}, ${form.longitude.toFixed(4)}` : "0.0000, 0.0000"}
            </p>
          </div>

          <button 
            disabled={isSubmitting || !form.street}
            onClick={handleSubmit}
            className="w-full bg-navy text-white py-5 font-heading text-xs font-bold uppercase tracking-[0.3em] hover:bg-gold hover:text-navy transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "REGISTERING NODE..." : "Confirm & Register Address"}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default AddressModal;