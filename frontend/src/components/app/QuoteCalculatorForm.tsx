import { useState } from "react";
import { Plus, Trash2, Package, Loader2, ArrowRight } from "lucide-react";
import { CALGARY_LOCATION, LAGOS_LOCATION } from "@/lib/zoneOptions";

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

type Direction = "CA_TO_NG" | "NG_TO_CA";

const DIRECTIONS: { value: Direction; fromLabel: string; toLabel: string }[] = [
  { value: "CA_TO_NG", fromLabel: "Calgary", toLabel: "Lagos" },
  { value: "NG_TO_CA", fromLabel: "Lagos", toLabel: "Calgary" },
];

const resolveLocations = (direction: Direction) =>
  direction === "CA_TO_NG"
    ? { origin: CALGARY_LOCATION, destination: LAGOS_LOCATION }
    : { origin: LAGOS_LOCATION, destination: CALGARY_LOCATION };

interface DirectionToggleProps {
  direction: Direction;
  onChange: (direction: Direction) => void;
}

const DirectionToggle = ({ direction, onChange }: DirectionToggleProps) => (
  <div className="space-y-4">
    <label className="text-[10px] font-bold text-navy/70 uppercase tracking-widest">
      Shipment Direction
    </label>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {DIRECTIONS.map((d) => {
        const isActive = direction === d.value;
        return (
          <button
            key={d.value}
            type="button"
            onClick={() => onChange(d.value)}
            className={`flex items-center justify-center gap-3 p-5 border-2 font-heading text-xs font-bold uppercase tracking-widest transition-colors ${
              isActive
                ? "border-gold bg-navy text-white"
                : "border-divider text-navy/70 hover:border-navy/40"
            }`}
          >
            <span>{d.fromLabel}</span>
            <ArrowRight size={14} className={isActive ? "text-gold" : "text-navy/40"} />
            <span>{d.toLabel}</span>
          </button>
        );
      })}
    </div>
  </div>
);

const emptyPackage = (): QuotePackageInput => ({ weight: 1, length: 10, width: 10, height: 10, quantity: 1 });

interface QuoteCalculatorFormProps {
  onSubmit: (values: QuoteFormValues) => void;
  loading: boolean;
}

const QuoteCalculatorForm = ({ onSubmit, loading }: QuoteCalculatorFormProps) => {
  const [direction, setDirection] = useState<Direction>("CA_TO_NG");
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

    if (packages.some((p) => p.weight <= 0 || p.length <= 0 || p.width <= 0 || p.height <= 0 || p.quantity <= 0)) {
      setError("Every package needs a positive weight, dimensions, and quantity.");
      return;
    }

    const { origin, destination } = resolveLocations(direction);
    onSubmit({ origin, destination, packages, insuranceValue });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-divider p-8 space-y-12">
      {/* DIRECTION */}
      <DirectionToggle direction={direction} onChange={setDirection} />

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
