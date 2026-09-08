import { useState } from "react";
import { Plus, Trash2, MapPin, Flag, Package, Loader2 } from "lucide-react";
import { ZONE_OPTIONS } from "@/lib/zoneOptions";

export interface QuotePackageInput {
  weight: number;
  length: number;
  width: number;
  height: number;
  quantity: number;
}

export interface QuoteFormValues {
  origin: { country: string; region: string; city?: string };
  destination: { country: string; region: string; city?: string };
  packages: QuotePackageInput[];
  insuranceValue: number;
}

interface LocationFieldsProps {
  label: string;
  icon: React.ReactNode;
  country: string;
  region: string;
  city: string;
  onChange: (next: { country: string; region: string; city: string }) => void;
}

const LocationFields = ({ label, icon, country, region, city, onChange }: LocationFieldsProps) => {
  const countryOption = ZONE_OPTIONS.find((c) => c.code === country);
  const regionOption = countryOption?.regions.find((r) => r.region === region);

  return (
    <div className="space-y-4">
      <label className="text-[10px] font-bold text-navy/70 uppercase tracking-widest flex items-center gap-2">
        {icon} {label}
      </label>

      <select
        value={country}
        onChange={(e) => onChange({ country: e.target.value, region: "", city: "" })}
        className="w-full border-2 border-divider p-4 font-heading text-[10px] font-bold uppercase tracking-widest appearance-none outline-none focus:border-gold transition-colors bg-transparent"
      >
        <option value="">SELECT COUNTRY</option>
        {ZONE_OPTIONS.map((c) => (
          <option key={c.code} value={c.code}>{c.label}</option>
        ))}
      </select>

      <select
        value={region}
        disabled={!countryOption}
        onChange={(e) => onChange({ country, region: e.target.value, city: "" })}
        className="w-full border-2 border-divider p-4 font-heading text-[10px] font-bold uppercase tracking-widest appearance-none outline-none focus:border-gold transition-colors bg-transparent disabled:opacity-30"
      >
        <option value="">SELECT PROVINCE / STATE</option>
        {countryOption?.regions.map((r) => (
          <option key={r.region} value={r.region}>{r.region}</option>
        ))}
      </select>

      <select
        value={city}
        disabled={!regionOption || regionOption.cities.length === 0}
        onChange={(e) => onChange({ country, region, city: e.target.value })}
        className="w-full border-2 border-divider p-4 font-heading text-[10px] font-bold uppercase tracking-widest appearance-none outline-none focus:border-gold transition-colors bg-transparent disabled:opacity-30"
      >
        <option value="">
          {regionOption && regionOption.cities.length > 0 ? "NO SPECIFIC CITY" : "NO CITY OPTIONS"}
        </option>
        {regionOption?.cities.map((cityName) => (
          <option key={cityName} value={cityName}>{cityName}</option>
        ))}
      </select>
    </div>
  );
};

const emptyPackage = (): QuotePackageInput => ({ weight: 1, length: 10, width: 10, height: 10, quantity: 1 });

interface QuoteCalculatorFormProps {
  onSubmit: (values: QuoteFormValues) => void;
  loading: boolean;
}

const QuoteCalculatorForm = ({ onSubmit, loading }: QuoteCalculatorFormProps) => {
  const [origin, setOrigin] = useState({ country: "", region: "", city: "" });
  const [destination, setDestination] = useState({ country: "", region: "", city: "" });
  const [packages, setPackages] = useState<QuotePackageInput[]>([emptyPackage()]);
  const [insuranceValue, setInsuranceValue] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const updatePackage = (index: number, field: keyof QuotePackageInput, value: number) => {
    setPackages((prev) => prev.map((pkg, i) => (i === index ? { ...pkg, [field]: value } : pkg)));
  };

  const addPackage = () => setPackages((prev) => [...prev, emptyPackage()]);
  const removePackage = (index: number) => setPackages((prev) => prev.filter((_, i) => i !== index));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!origin.country || !origin.region) {
      setError("Select an origin country and province/state.");
      return;
    }
    if (!destination.country || !destination.region) {
      setError("Select a destination country and province/state.");
      return;
    }
    if (packages.some((p) => p.weight <= 0 || p.length <= 0 || p.width <= 0 || p.height <= 0 || p.quantity <= 0)) {
      setError("Every package needs a positive weight, dimensions, and quantity.");
      return;
    }

    onSubmit({
      origin: { country: origin.country, region: origin.region, city: origin.city || undefined },
      destination: { country: destination.country, region: destination.region, city: destination.city || undefined },
      packages,
      insuranceValue,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-divider p-8 space-y-12">
      {/* LOCATIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <LocationFields
          label="Origin"
          icon={<Flag size={12} />}
          country={origin.country}
          region={origin.region}
          city={origin.city}
          onChange={setOrigin}
        />
        <LocationFields
          label="Destination"
          icon={<MapPin size={12} />}
          country={destination.country}
          region={destination.region}
          city={destination.city}
          onChange={setDestination}
        />
      </div>

      {/* PACKAGES */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-navy flex items-center gap-2">
            <Package size={14} /> Package Specifications
          </h3>
          <button type="button" onClick={addPackage} className="text-gold-dark text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:underline">
            <Plus size={14} /> Add Package
          </button>
        </div>

        <div className="space-y-4">
          {packages.map((pkg, idx) => (
            <div key={idx} className="flex items-center gap-4 bg-ivory/30 p-4 border border-divider">
              <div className="flex-1 min-w-0 grid grid-cols-2 md:grid-cols-5 gap-4">
                {(["weight", "length", "width", "height", "quantity"] as const).map((field) => (
                  <div key={field} className="space-y-1">
                    <p className="text-[8px] font-bold text-navy/70 uppercase">
                      {field === "weight" ? "Weight (kg)" : field === "quantity" ? "Qty" : `${field} (cm)`}
                    </p>
                    <input
                      type="number"
                      min={0}
                      value={pkg[field]}
                      onChange={(e) => updatePackage(idx, field, Number(e.target.value))}
                      className="bg-transparent border-b border-divider w-full text-xs font-bold font-mono py-1 outline-none"
                    />
                  </div>
                ))}
              </div>
              {idx > 0 && (
                <button type="button" onClick={() => removePackage(idx)} className="text-navy/50 hover:text-red-500 transition-colors">
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* INSURANCE */}
      <div className="max-w-xs space-y-1">
        <p className="text-[8px] font-bold text-navy/70 uppercase">Declared Value for Insurance (optional)</p>
        <input
          type="number"
          min={0}
          value={insuranceValue}
          onChange={(e) => setInsuranceValue(Number(e.target.value))}
          className="bg-transparent border-b border-divider w-full text-xs font-bold font-mono py-1 outline-none"
        />
      </div>

      {error && (
        <p className="text-xs font-bold text-red-500 uppercase tracking-widest">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-navy text-white py-6 font-heading text-sm font-bold uppercase tracking-[0.4em] hover:bg-gold hover:text-navy transition-all disabled:opacity-50 flex items-center justify-center gap-3"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" size={16} /> CALCULATING RATES...
          </>
        ) : (
          "GET INSTANT QUOTE"
        )}
      </button>
    </form>
  );
};

export default QuoteCalculatorForm;
