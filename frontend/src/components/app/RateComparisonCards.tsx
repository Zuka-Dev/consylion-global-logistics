import { motion } from "framer-motion";
import { Plane, Ship, Zap, Boxes, ArrowRight } from "lucide-react";

export interface QuoteResult {
  quoteId: string;
  serviceTier: "AIR_FREIGHT" | "OCEAN_FREIGHT" | "EXPRESS" | "STANDARD_CONSOLIDATION";
  chargeableWeightKg: number;
  ratePerKg: number;
  minCharge: number;
  fuelSurchargePct: number;
  baseRate: number;
  fuelSurcharge: number;
  insuranceCost: number;
  totalPrice: number;
  estimatedTransitDaysMin: number;
  estimatedTransitDaysMax: number;
  expiresAt: string;
}

const TIER_META: Record<QuoteResult["serviceTier"], { label: string; icon: React.ReactNode }> = {
  EXPRESS: { label: "Express", icon: <Zap size={20} /> },
  AIR_FREIGHT: { label: "Air Freight", icon: <Plane size={20} /> },
  STANDARD_CONSOLIDATION: { label: "Standard Consolidation", icon: <Boxes size={20} /> },
  OCEAN_FREIGHT: { label: "Ocean Freight", icon: <Ship size={20} /> },
};

interface RateComparisonCardsProps {
  quotes: QuoteResult[];
  onBookNow: (quote: QuoteResult) => void;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

const RateComparisonCards = ({ quotes, onBookNow }: RateComparisonCardsProps) => {
  const sorted = [...quotes].sort((a, b) => a.totalPrice - b.totalPrice);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-divider border border-divider">
      {sorted.map((quote, index) => {
        const meta = TIER_META[quote.serviceTier];
        return (
          <motion.div
            key={quote.quoteId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 text-gold mb-6">
                {meta.icon}
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-navy">
                  {meta.label}
                </p>
              </div>

              <p className="font-heading text-3xl font-bold text-navy mb-1">
                {formatCurrency(quote.totalPrice)}
              </p>
              <p className="text-[9px] font-bold text-navy/60 uppercase tracking-widest mb-8">
                Estimated Total
              </p>

              <div className="space-y-3 mb-8 border-t border-divider pt-6">
                <div className="flex justify-between text-xs">
                  <span className="text-navy/70 uppercase tracking-widest text-[9px] font-bold">Transit Time</span>
                  <span className="font-mono font-bold text-navy">
                    {quote.estimatedTransitDaysMin}-{quote.estimatedTransitDaysMax} days
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-navy/70 uppercase tracking-widest text-[9px] font-bold">Freight Charge</span>
                  <span className="font-mono font-bold text-navy">{formatCurrency(quote.baseRate)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-navy/70 uppercase tracking-widest text-[9px] font-bold">Fuel Surcharge</span>
                  <span className="font-mono font-bold text-navy">{formatCurrency(quote.fuelSurcharge)}</span>
                </div>
                {quote.insuranceCost > 0 && (
                  <div className="flex justify-between text-xs">
                    <span className="text-navy/70 uppercase tracking-widest text-[9px] font-bold">Insurance</span>
                    <span className="font-mono font-bold text-navy">{formatCurrency(quote.insuranceCost)}</span>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => onBookNow(quote)}
              className="w-full bg-navy text-white py-4 font-heading text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-gold hover:text-navy transition-all flex items-center justify-center gap-2"
            >
              Book Now <ArrowRight size={14} />
            </button>
          </motion.div>
        );
      })}
    </div>
  );
};

export default RateComparisonCards;
