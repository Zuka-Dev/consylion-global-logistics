import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { shipmentService, invoiceService } from "@/lib/api";
import { generateInvoicePdf } from "@/lib/generateInvoicePdf";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  ChevronLeft, Box, Clock, ShieldCheck, MapPin,
  Layers, CreditCard, FileText, Download, TrendingUp,
  AlertCircle, Loader2
} from "lucide-react";

const ShipmentDetails = () => {
  const { id } = useParams();
  const [shipment, setShipment] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [invoiceBusy, setInvoiceBusy] = useState(false);

  useEffect(() => {
    fetchShipment();
  }, [id]);

  const fetchShipment = async () => {
    try {
      const res = await shipmentService.getById(id!);
      setShipment(res.data.data || res.data);
    } catch (error) {
      console.error("Error fetching telemetry:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInvoiceAction = async () => {
    setInvoiceBusy(true);
    try {
      let invoiceData;
      if (shipment.invoice) {
        const res = await invoiceService.getData(shipment.invoice.id);
        invoiceData = res.data?.data || res.data;
      } else {
        const res = await invoiceService.generate(shipment.id);
        invoiceData = res.data?.data || res.data;
        await fetchShipment();
      }
      await generateInvoicePdf(invoiceData);
    } catch (err) {
      console.error(err);
      toast.error("Unable to generate the invoice.");
    } finally {
      setInvoiceBusy(false);
    }
  };

  if (loading || !shipment) {
    return (
      <AppLayout>
        <div className="h-[60vh] flex items-center justify-center font-heading text-[10px] uppercase tracking-[0.5em] text-navy/60 animate-pulse">
          Synchronizing Global Ledger...
        </div>
      </AppLayout>
    );
  }

  const { quote, payment, invoice } = shipment;

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto py-10 px-6">
        
        {/* BREADCRUMBS & LIVE STATUS */}
        <div className="flex justify-between items-center mb-10">
          <Link to="/app/shipments" className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-navy/70 hover:text-gold transition-colors group">
            <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Registry Overview
          </Link>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-navy/60">Live Manifest</span>
            </div>
            <button className="bg-navy text-white px-4 py-2 text-[9px] font-bold uppercase tracking-widest hover:bg-gold hover:text-navy transition-all">
              Edit Parameters
            </button>
          </div>
        </div>

        {/* TOP LEVEL: SHIPMENT IDENTITY & FINANCIAL SNAPSHOT */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-px bg-divider border border-divider mb-12">
          <div className="lg:col-span-2 bg-white p-8">
            <p className="text-gold-dark font-bold text-[10px] uppercase tracking-[0.4em] mb-3">Shipment Identifier</p>
            <h1 className="font-heading text-4xl font-bold text-navy mb-4 tracking-tighter uppercase">{shipment.trackingNumber}</h1>
            <div className="flex gap-3">
              <span className="px-3 py-1 bg-navy text-white text-[9px] font-bold uppercase tracking-widest">{shipment.serviceClass}</span>
              <span className="px-3 py-1 border border-divider text-navy text-[9px] font-bold uppercase tracking-widest">{shipment.status}</span>
            </div>
          </div>
          
          <div className="bg-ivory/30 p-8">
            <p className="text-navy/70 font-bold text-[9px] uppercase tracking-widest mb-3">Financial Status</p>
            <div className="flex items-end gap-1 mb-2">
              <span className="text-[10px] font-bold text-navy mb-1.5">$</span>
              <span className="text-3xl font-heading font-bold text-navy leading-none">{payment?.amount || quote?.totalPrice}</span>
              <span className="text-[10px] font-bold text-navy/70 mb-1.5">{payment?.currency || "USD"}</span>
            </div>
            <span className={`text-[9px] font-bold uppercase tracking-widest ${payment?.status === 'PAID' ? 'text-green-600' : 'text-amber-600'}`}>
              ● {payment?.status || "UNPAID"}
            </span>
          </div>

          <div className="bg-white p-8 flex flex-col justify-center">
            <div className="flex items-center gap-3 text-gold mb-2">
              <ShieldCheck size={20} />
              <span className="text-[9px] font-bold uppercase tracking-widest text-navy/70 font-heading">Security Protocol</span>
            </div>
            <p className="text-[10px] font-bold text-navy uppercase leading-tight">AES-256 Encrypted Manifest</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT: LOGISTICS DATA */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* CARGO MANIFEST */}
            <section>
              <div className="flex items-center justify-between border-b border-divider pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <Layers size={18} className="text-gold" />
                  <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-navy">Unit Manifest</h3>
                </div>
                <span className="text-[10px] font-mono text-navy/70">{shipment.packages?.length} Active Units</span>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {shipment.packages?.map((p: any, idx: number) => (
                  <div key={p.id} className="flex items-center justify-between p-5 bg-white border border-divider hover:border-gold transition-colors">
                    <div className="flex items-center gap-6">
                      <div className="w-10 h-10 bg-ivory flex items-center justify-center border border-divider">
                        <Box size={16} className="text-navy/70" />
                      </div>
                      <div>
                        <p className="font-mono text-xs font-bold text-navy uppercase">U-{idx + 1} // {p.id.split('-')[0]}</p>
                        <p className="text-[9px] text-navy/70 uppercase font-bold tracking-widest">Dim: {p.length}x{p.width}x{p.height} CM</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-heading text-sm font-bold text-navy">{p.weight} KG</p>
                      <p className="text-[9px] uppercase font-bold text-gold-dark tracking-widest">Qty: {p.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* FINANCIAL BREAKDOWN */}
            <section className="bg-ivory/20 border border-divider p-8">
              <div className="flex items-center gap-3 mb-8">
                <CreditCard size={18} className="text-gold" />
                <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-navy">Fee Ledger</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                  <p className="text-[9px] font-bold text-navy/60 uppercase tracking-widest mb-1">Base Rate</p>
                  <p className="font-mono text-sm font-bold">${quote?.baseRate}</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold text-navy/60 uppercase tracking-widest mb-1">Fuel Surcharge</p>
                  <p className="font-mono text-sm font-bold text-amber-600">+${quote?.fuelSurcharge}</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold text-navy/60 uppercase tracking-widest mb-1">Service Fee</p>
                  <p className="font-mono text-sm font-bold">+${quote?.serviceFee}</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold text-navy/60 uppercase tracking-widest mb-1">Total Due</p>
                  <p className="font-mono text-sm font-bold text-navy border-b border-gold inline-block">${quote?.totalPrice}</p>
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT: ADMINISTRATIVE & HISTORY */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* QUICK ACTIONS / DOCUMENTS */}
            <section className="bg-navy p-8 text-white">
              <h3 className="font-heading text-[10px] font-bold uppercase tracking-[0.3em] mb-6 text-gold">Administrative Nodes</h3>
              <div className="space-y-4">
                <button
                  onClick={handleInvoiceAction}
                  disabled={invoiceBusy}
                  className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/10 transition-all group disabled:opacity-50"
                >
                  <div className="flex items-center gap-3">
                    <FileText size={16} className="text-gold" />
                    <div className="text-left">
                      <p className="text-[10px] font-bold uppercase">
                        {invoice ? "Official Invoice" : "Generate Invoice"}
                      </p>
                      {invoice && (
                        <p className="text-[8px] text-white/40 font-mono uppercase">{invoice.invoiceNumber}</p>
                      )}
                    </div>
                  </div>
                  {invoiceBusy ? (
                    <Loader2 size={14} className="text-gold animate-spin" />
                  ) : (
                    <Download size={14} className="text-white/40 group-hover:text-gold" />
                  )}
                </button>
                <button className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/10 opacity-50 cursor-not-allowed">
                  <div className="flex items-center gap-3">
                    <AlertCircle size={16} />
                    <p className="text-[10px] font-bold uppercase">Report Discrepancy</p>
                  </div>
                </button>
              </div>
            </section>

            {/* EVENT TIMELINE */}
            <section className="bg-white border border-divider p-8">
              <div className="flex items-center gap-3 mb-8 pb-4 border-b border-divider">
                <Clock size={16} className="text-gold" />
                <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-navy">Registry Logs</h3>
              </div>
              
              <div className="space-y-8 relative">
                <div className="absolute left-[7px] top-2 bottom-2 w-px bg-divider" />
                {shipment.trackingEvents?.slice().reverse().map((event: any, idx: number) => (
                  <div key={event.id} className="relative pl-8">
                    <div className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 bg-white transition-colors ${idx === 0 ? 'border-gold scale-110' : 'border-divider'}`} />
                    <div>
                      <p className={`font-heading text-[10px] font-bold uppercase tracking-widest mb-1 ${idx === 0 ? 'text-navy' : 'text-navy/60'}`}>
                        {event.status}
                      </p>
                      <p className="text-[10px] text-charcoal/60 leading-tight mb-2 uppercase font-body tracking-tight">
                        {event.description}
                      </p>
                      <div className="flex items-center justify-between gap-2 text-navy/60 font-mono text-[8px] uppercase">
                        <span className="flex items-center gap-1"><MapPin size={8} /> {event.location || "Origin"}</span>
                        <span>{new Date(event.timestamp).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

        </div>
      </div>
    </AppLayout>
  );
};

export default ShipmentDetails;