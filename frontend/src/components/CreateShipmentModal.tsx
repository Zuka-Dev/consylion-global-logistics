import { addressService, shipmentService, userService } from "@/lib/api";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Package, ArrowRight, Truck, Plus, Trash2, MapPinPlus } from "lucide-react";
import AddressModal from "./AddressModal";
import { QuoteResult } from "./app/RateComparisonCards";

const TIER_TO_SERVICE_CLASS: Record<QuoteResult["serviceTier"], "EXPRESS" | "STANDARD"> = {
  AIR_FREIGHT: "EXPRESS",
  EXPRESS: "EXPRESS",
  OCEAN_FREIGHT: "STANDARD",
  STANDARD_CONSOLIDATION: "STANDARD",
};

export interface DraftQuote {
  quoteId: string;
  serviceTier: QuoteResult["serviceTier"];
  originZoneCode: string;
  destinationZoneCode: string;
  packages: { weight: number; length: number; width: number; height: number; quantity: number }[];
  insuranceValue: number;
  totalPrice: number;
}

const CreateShipmentModal = ({ onClose, onCreated, draftQuote }: { onClose: () => void; onCreated: () => void; draftQuote?: DraftQuote }) => {
  const [addresses, setAddresses] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [form, setForm] = useState(() => ({
    pickupAddressId: "",
    destinationAddressId: "",
    shipmentType: "PARCEL",
    serviceClass: draftQuote ? TIER_TO_SERVICE_CLASS[draftQuote.serviceTier] : "STANDARD",
    insuranceValue: draftQuote?.insuranceValue ?? 0,
    packages: draftQuote?.packages.length
      ? draftQuote.packages.map((p) => ({ ...p }))
      : [{ weight: 1, length: 10, width: 10, height: 10, quantity: 1 }],
  }));

  useEffect(() => { fetchAddresses(); }, []);

const fetchAddresses = async () => {
  try {
    const res = await userService.getProfile();
    const profile = res.data?.data?.profile || res.data?.profile;

    if (!profile) return;

    // Filter IDs that actually exist in the profile
    const addressIds = [
      profile.defaultPickupAddressId,
      profile.billingAddressId
    ].filter(Boolean);

    const addressResponses = await Promise.all(
      addressIds.map((id) => addressService.get(id))
    );

    const fullAddresses = addressResponses.map(
      (r) => r.data?.data || r.data
    );

    setAddresses(fullAddresses);
  } catch (err) {
    console.error("Address registry sync failed:", err);
  }
};

  const addPackage = () => {
    setForm({ ...form, packages: [...form.packages, { weight: 1, length: 10, width: 10, height: 10, quantity: 1 }] });
  };

  const removePackage = (index: number) => {
    setForm({ ...form, packages: form.packages.filter((_, i) => i !== index) });
  };

  const updatePackage = (index: number, field: string, value: number) => {
    const updatedPackages = [...form.packages];
    updatedPackages[index] = { ...updatedPackages[index], [field]: value };
    setForm({ ...form, packages: updatedPackages });
  };

  const handleSubmit = async () => {
    if (!form.pickupAddressId || !form.destinationAddressId) {
      alert("Please select both Origin and Destination nodes.");
      return;
    }
    setLoading(true);
    try {
      const payload = draftQuote ? { ...form, quoteId: draftQuote.quoteId } : form;
      await shipmentService.create(payload);
      onCreated();
      onClose();
    } catch (err) { 
      console.error(err); 
    } finally { 
      setLoading(false); 
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose} className="absolute inset-0 bg-navy/90 backdrop-blur-md" />
        
        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative bg-white w-full max-w-2xl border border-divider overflow-hidden shadow-2xl">
          <div className="p-8 border-b border-divider flex justify-between items-center">
            <div>
              <p className="text-gold-dark text-[10px] font-bold uppercase tracking-[0.4em] mb-1">Operations</p>
              <h2 className="font-heading text-2xl font-bold text-navy uppercase">Initialize Manifest</h2>
            </div>
            <button onClick={onClose} className="hover:rotate-90 transition-transform"><X size={24} /></button>
          </div>

          {draftQuote && (
            <div className="bg-navy text-white px-8 py-4 flex items-center justify-between">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em]">
                Booking Quote: {draftQuote.originZoneCode} <span className="text-gold">&rarr;</span> {draftQuote.destinationZoneCode} &middot; {draftQuote.serviceTier.replace("_", " ")}
              </p>
              <p className="font-mono text-sm font-bold text-gold">${draftQuote.totalPrice.toFixed(2)}</p>
            </div>
          )}

          <div className="p-8 max-h-[70vh] overflow-y-auto custom-scrollbar space-y-12">
            <div className="flex justify-end">
              <button 
                onClick={() => setShowAddressModal(true)}
                className="text-[9px] font-bold text-gold-dark uppercase tracking-widest flex items-center gap-2 hover:bg-gold/10 p-2 transition-colors"
              >
                <MapPinPlus size={14} /> Register New Address Node
              </button>
            </div>

            {/* NODE SELECTION */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
              <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-ivory border border-divider rounded-full items-center justify-center z-10 text-gold">
                <ArrowRight size={16} />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-bold text-navy/70 uppercase tracking-widest flex items-center gap-2">
                  <Truck size={12} /> Origin Node
                </label>
                <select 
                  value={form.pickupAddressId}
                  onChange={(e) => setForm({ ...form, pickupAddressId: e.target.value })}
                  className="w-full border-2 border-divider p-4 font-heading text-[10px] font-bold uppercase tracking-widest appearance-none outline-none focus:border-gold transition-colors bg-transparent"
                >
                  <option value="">SELECT ORIGIN</option>
                  {addresses.map((a) => <option key={a.id} value={a.id}>{a.street}, {a.city}</option>)}
                </select>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-bold text-navy/70 uppercase tracking-widest flex items-center gap-2">
                  <Package size={12} /> Destination Node
                </label>
                <select 
                  value={form.destinationAddressId}
                  onChange={(e) => setForm({ ...form, destinationAddressId: e.target.value })}
                  className="w-full border-2 border-divider p-4 font-heading text-[10px] font-bold uppercase tracking-widest appearance-none outline-none focus:border-gold transition-colors bg-transparent"
                >
                  <option value="">SELECT DESTINATION</option>
                  {addresses.map((a) => <option key={a.id} value={a.id}>{a.street}, {a.city}</option>)}
                </select>
              </div>
            </div>

            {/* UNIT SPECIFICATIONS */}
            <section>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-navy">Cargo Specifications</h3>
                <button onClick={addPackage} className="text-gold-dark text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:underline">
                  <Plus size={14} /> Add Unit
                </button>
              </div>
              
              <div className="space-y-4">
                {form.packages.map((pkg, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-ivory/30 p-4 border border-divider group">
                    <div className="flex-1 grid grid-cols-2 md:grid-cols-5 gap-4">
                      {(["weight", "length", "width", "height", "quantity"] as const).map((field) => (
                        <div key={field} className="space-y-1">
                          <p className="text-[8px] font-bold text-navy/70 uppercase">
                            {field === "weight" ? "Weight (KG)" : field === "quantity" ? "Qty" : `${field} (cm)`}
                          </p>
                          <input
                            type="number"
                            value={pkg[field]}
                            onChange={(e) => updatePackage(idx, field, Number(e.target.value))}
                            className="bg-transparent border-b border-divider w-full text-xs font-bold font-mono py-1 outline-none"
                          />
                        </div>
                      ))}
                    </div>
                    {idx > 0 && (
                      <button onClick={() => removePackage(idx)} className="text-navy/50 hover:text-red-500 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <button 
              disabled={loading}
              onClick={handleSubmit}
              className="w-full bg-navy text-white py-6 font-heading text-sm font-bold uppercase tracking-[0.4em] hover:bg-gold hover:text-navy transition-all disabled:opacity-50"
            >
              {loading ? "INITIALIZING SECURE PROTOCOL..." : "EXECUTE MANIFEST CREATION"}
            </button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showAddressModal && (
          <AddressModal 
            onClose={() => setShowAddressModal(false)} 
            onCreated={() => {
              fetchAddresses();
              setShowAddressModal(false);
            }} 
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default CreateShipmentModal;