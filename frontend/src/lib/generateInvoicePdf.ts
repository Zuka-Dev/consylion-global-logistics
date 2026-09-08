import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export interface InvoiceLineItem {
  label: string;
  amount: number;
}

export interface InvoiceData {
  invoiceId: string;
  invoiceNumber: string;
  createdAt: string;
  company: { name: string; ceo: string; ceoTitle: string };
  customer: { fullName: string; companyName?: string | null; email: string };
  shipment: { trackingNumber: string; serviceClass: string; shipmentType: string };
  lineItems: InvoiceLineItem[];
  amount: number;
  currency: string;
}

const NAVY: [number, number, number] = [10, 25, 47]; // #0A192F
const GOLD: [number, number, number] = [212, 175, 55]; // #D4AF37
const CHARCOAL: [number, number, number] = [44, 44, 44];

// Loads /logo1.png from the public folder as a base64 data URL so it can be
// embedded in the PDF (jsPDF needs image data, not a URL).
const loadLogoBase64 = async (): Promise<string | null> => {
  try {
    const res = await fetch("/logo1.png");
    const blob = await res.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
};

const formatCurrency = (value: number, currency: string) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format(value);

export const generateInvoicePdf = async (data: InvoiceData) => {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = 40;

  // HEADER BAND
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageWidth, 90, "F");

  const logoBase64 = await loadLogoBase64();
  if (logoBase64) {
    try {
      doc.addImage(logoBase64, "PNG", marginX, 18, 54, 54);
    } catch {
      // If the image fails to decode, just skip it rather than fail the export.
    }
  }

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text(data.company.name.toUpperCase(), marginX + 65, 40);

  doc.setTextColor(...GOLD);
  doc.setFontSize(8);
  doc.text("CANADA – NIGERIA FREIGHT CORRIDOR", marginX + 65, 55);

  doc.setTextColor(...GOLD);
  doc.setFontSize(20);
  doc.text("INVOICE", pageWidth - marginX, 45, { align: "right" });

  // GOLD ACCENT RULE
  doc.setFillColor(...GOLD);
  doc.rect(0, 90, pageWidth, 3, "F");

  // META ROW
  let y = 120;
  doc.setTextColor(...CHARCOAL);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`Invoice #: ${data.invoiceNumber}`, marginX, y);
  doc.text(`Date: ${new Date(data.createdAt).toDateString()}`, pageWidth - marginX, y, { align: "right" });
  y += 16;
  doc.text(`Tracking #: ${data.shipment.trackingNumber}`, marginX, y);
  doc.text(`Service: ${data.shipment.serviceClass}`, pageWidth - marginX, y, { align: "right" });

  // BILL TO
  y += 36;
  doc.setTextColor(...NAVY);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("BILL TO", marginX, y);
  y += 16;
  doc.setTextColor(...CHARCOAL);
  doc.setFont("helvetica", "normal");
  doc.text(data.customer.fullName, marginX, y);
  if (data.customer.companyName) {
    y += 14;
    doc.text(data.customer.companyName, marginX, y);
  }
  y += 14;
  doc.text(data.customer.email, marginX, y);

  // LINE ITEMS TABLE
  const rows = data.lineItems.length > 0
    ? data.lineItems.map((item) => [item.label, formatCurrency(item.amount, data.currency)])
    : [["Amount Due", formatCurrency(data.amount, data.currency)]];

  autoTable(doc, {
    startY: y + 24,
    margin: { left: marginX, right: marginX },
    head: [["Description", "Amount"]],
    body: rows,
    theme: "plain",
    headStyles: { fillColor: NAVY, textColor: [255, 255, 255], fontStyle: "bold", fontSize: 9 },
    bodyStyles: { fontSize: 10, textColor: CHARCOAL, lineColor: [229, 229, 229], lineWidth: 0.5 },
    columnStyles: { 1: { halign: "right" } },
    foot: [["TOTAL", formatCurrency(data.amount, data.currency)]],
    footStyles: { fillColor: GOLD, textColor: NAVY, fontStyle: "bold", fontSize: 11 },
  });

  // FOOTER — signature block
  const pageHeight = doc.internal.pageSize.getHeight();
  const footerY = pageHeight - 110;

  doc.setDrawColor(...NAVY);
  doc.setLineWidth(1);
  doc.line(marginX, footerY, pageWidth - marginX, footerY);

  doc.setFont("helvetica", "italic");
  doc.setFontSize(14);
  doc.setTextColor(...NAVY);
  doc.text(data.company.ceo, marginX, footerY + 30);
  doc.setLineWidth(0.5);
  doc.line(marginX, footerY + 34, marginX + 160, footerY + 34);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...CHARCOAL);
  doc.text(data.company.ceoTitle, marginX, footerY + 46);
  doc.text(data.company.name, marginX, footerY + 58);

  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text(
    "This is a system-generated invoice. For questions, contact support@consylion.com.",
    pageWidth / 2,
    footerY + 80,
    { align: "center" },
  );

  doc.save(`${data.invoiceNumber}.pdf`);
};
