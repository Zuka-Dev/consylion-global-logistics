import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { quoteService } from "@/lib/api";
import { AnimatePresence, motion } from "framer-motion";
import { Calculator, Radar } from "lucide-react";
import { toast } from "sonner";
import QuoteCalculatorForm, { QuoteFormValues } from "@/components/app/QuoteCalculatorForm";
import RateComparisonCards, { QuoteResult } from "@/components/app/RateComparisonCards";
import CreateShipmentModal, { DraftQuote } from "@/components/CreateShipmentModal";

interface QuoteResponse {
  originZoneCode: string;
  destinationZoneCode: string;
  quotes: QuoteResult[];
}

const Quote = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<QuoteResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastSubmitted, setLastSubmitted] = useState<QuoteFormValues | null>(null);
  const [bookingDraft, setBookingDraft] = useState<DraftQuote | null>(null);

  const handleSubmit = async (values: QuoteFormValues) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await quoteService.calculate(values);
      const data = res.data?.data || res.data;
      setResult(data);
      setLastSubmitted(values);
    } catch (err: any) {
      const message =
        err?.response?.data?.message ||
        "Unable to calculate rates for this route. Try a different origin/destination.";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = (quote: QuoteResult) => {
    if (!lastSubmitted) return;
    setBookingDraft({
      quoteId: quote.quoteId,
      serviceTier: quote.serviceTier,
      originZoneCode: result?.originZoneCode || "",
      destinationZoneCode: result?.destinationZoneCode || "",
      packages: lastSubmitted.packages,
      insuranceValue: lastSubmitted.insuranceValue,
      totalPrice: quote.totalPrice,
    });
  };

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto py-12 px-6 min-w-0 overflow-x-hidden">
        {/* HEADER */}
        <div className="text-center mb-16">
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.5em] text-gold-dark mb-4">
            Instant Rate Engine
          </p>
          <h1 className="font-heading text-4xl font-bold text-navy uppercase tracking-tighter flex items-center justify-center gap-4">
            <Calculator className="text-gold" size={32} /> Get a Quote
          </h1>
        </div>

        <QuoteCalculatorForm onSubmit={handleSubmit} loading={loading} />

        <div className="mt-16">
          {loading && (
            <div className="h-48 flex flex-col items-center justify-center gap-4">
              <Radar className="text-gold animate-spin" size={32} />
              <p className="font-heading text-[10px] tracking-[0.5em] text-navy/60">
                CALCULATING RATES ACROSS THE NETWORK...
              </p>
            </div>
          )}

          <AnimatePresence mode="wait">
            {!loading && result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="flex items-center justify-between mb-6 border-b border-divider pb-4">
                  <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-navy">
                    {result.originZoneCode} <span className="text-gold">&rarr;</span> {result.destinationZoneCode}
                  </p>
                  <p className="text-[9px] font-bold text-navy/60 uppercase tracking-widest">
                    {result.quotes.length} Service Options
                  </p>
                </div>
                <RateComparisonCards quotes={result.quotes} onBookNow={handleBookNow} />
              </motion.div>
            )}
          </AnimatePresence>

          {!loading && !result && !error && (
            <div className="border-t border-divider pt-12 text-center">
              <div className="inline-block p-4 bg-ivory/50 border border-divider mb-4">
                <Calculator className="text-navy/40" size={32} />
              </div>
              <p className="font-heading text-[10px] uppercase tracking-[0.4em] text-navy/50">
                Enter shipment details above to compare live rates.
              </p>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {bookingDraft && (
          <CreateShipmentModal
            draftQuote={bookingDraft}
            onClose={() => setBookingDraft(null)}
            onCreated={() => {
              setBookingDraft(null);
              toast.success("Shipment booked from your quote.");
            }}
          />
        )}
      </AnimatePresence>
    </AppLayout>
  );
};

export default Quote;
