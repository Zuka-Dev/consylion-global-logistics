import { useEffect, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { invoiceService } from "@/lib/api";
import { motion } from "framer-motion";
import { Receipt, Download, Radar, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface InvoiceRow {
  id: string;
  invoiceNumber: string;
  createdAt: string;
  shipment: { trackingNumber: string };
}

const Invoices = () => {
  const [invoices, setInvoices] = useState<InvoiceRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      setLoading(true);
      const res = await invoiceService.getMy();
      setInvoices(res.data?.data || res.data || []);
    } catch (err) {
      console.error("Invoice registry sync failed:", err);
      toast.error("Unable to load invoices.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (invoice: InvoiceRow) => {
    setDownloadingId(invoice.id);
    try {
      const res = await invoiceService.download(invoice.id);
      const blobUrl = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `${invoice.invoiceNumber}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error(err);
      toast.error("Unable to download this invoice.");
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-divider pb-8">
          <div>
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-gold-dark mb-2">Billing Ledger</p>
            <h1 className="font-heading text-4xl font-bold text-navy uppercase flex items-center gap-4">
              <Receipt className="text-gold" size={32} /> Invoices
            </h1>
          </div>
        </div>

        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center gap-4">
            <Radar className="text-gold animate-spin" size={32} />
            <p className="font-heading text-[10px] tracking-[0.5em] text-navy/60">
              SYNCHRONIZING BILLING RECORDS...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-px bg-divider border border-divider">
            {invoices.length > 0 ? (
              invoices.map((inv, index) => (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={inv.id}
                  className="bg-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-8 lg:gap-16">
                    <div>
                      <p className="text-[9px] uppercase font-bold tracking-widest text-navy/60 mb-1">Invoice Number</p>
                      <p className="font-mono text-lg font-bold text-navy uppercase">{inv.invoiceNumber}</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase font-bold tracking-widest text-navy/60 mb-1">Tracking Reference</p>
                      <p className="font-mono text-sm font-bold text-navy uppercase">{inv.shipment?.trackingNumber}</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase font-bold tracking-widest text-navy/60 mb-1">Issued</p>
                      <p className="font-body text-xs text-charcoal">{new Date(inv.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDownload(inv)}
                    disabled={downloadingId === inv.id}
                    className="bg-navy text-white px-6 py-3 font-heading text-[10px] font-bold uppercase tracking-widest hover:bg-gold hover:text-navy transition-all flex items-center gap-2 disabled:opacity-50 shrink-0"
                  >
                    {downloadingId === inv.id ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Download size={14} />
                    )}
                    Download PDF
                  </button>
                </motion.div>
              ))
            ) : (
              <div className="bg-white p-20 text-center">
                <p className="font-heading text-[10px] uppercase tracking-widest text-navy/40">
                  No invoices on file yet.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Invoices;
