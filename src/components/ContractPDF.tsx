import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image, Font } from '@react-pdf/renderer';

// Define styles for the PDF
const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: '#334155',
    lineHeight: 1.5,
  },
  logoContainer: {
    marginBottom: 20,
    alignItems: 'center',
  },
  logo: {
    width: 120,
  },
  headerCenter: {
    textAlign: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#0f172a',
    marginTop: 15,
    marginBottom: 5,
  },
  paragraph: {
    marginBottom: 8,
    textAlign: 'justify',
  },
  note: {
    fontSize: 9,
    fontStyle: 'italic',
    color: '#64748b',
    marginTop: 4,
    marginBottom: 8,
    padding: 8,
    backgroundColor: '#f8fafc',
    borderLeft: '2pt solid #cbd5e1',
  },
  signatureBlock: {
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  signatureColumn: {
    width: '45%',
  },
  signatureLine: {
    marginTop: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
    width: '100%',
  }
});

const ContractPDF = () => (
  <Document>
    <Page size="LETTER" style={styles.page}>
      
      {/* LOGO */}
      <View style={styles.logoContainer}>
        <Image src="/logo1.png" style={styles.logo} />
      </View>

      {/* HEADER */}
      <View style={styles.headerCenter}>
        <Text style={styles.title}>CONSYLION GLOBAL LOGISTICS INC.</Text>
        <Text style={styles.subtitle}>Business Development Representative — Independent Contractor Agreement</Text>
      </View>

      <Text style={styles.paragraph}>
        This Agreement is made between Consylion Global Logistics Inc. ("the Company"), a division of Consylion Holdings Inc., and ____________________________________ ("the Contractor"), effective as of _____________________.
      </Text>

      {/* 2.1 */}
      <Text style={styles.sectionTitle}>2.1 Nature of Relationship</Text>
      <Text style={styles.paragraph}>The Contractor is engaged as an independent contractor, not an employee, of the Company. Nothing in this Agreement creates an employment, partnership, joint venture, or agency relationship except as expressly stated.</Text>
      <Text style={styles.paragraph}>The Contractor controls the manner, means, and hours of performing the services, subject only to the deliverables and standards described in this Agreement and its schedules.</Text>
      <Text style={styles.paragraph}>The Contractor is not required to perform services exclusively for the Company and may provide services to other clients, provided this does not conflict with Sections 2.7–2.9 (Confidentiality, Non-Solicitation, and Restrictive Covenants).</Text>
      <Text style={styles.paragraph}>The Contractor is responsible for their own income tax remittances, CPP/EI contributions (if applicable to their business structure), business licensing, and insurance. The Company will not make source deductions and will issue the applicable tax reporting slip (e.g., T4A) annually.</Text>
      <Text style={styles.paragraph}>The Contractor is responsible for their own equipment, vehicle, phone, and incidental business expenses unless otherwise agreed in writing.</Text>

      {/* 2.2 */}
      <Text style={styles.sectionTitle}>2.2 Territory & Scope</Text>
      <Text style={styles.paragraph}>The Contractor is assigned the territory of __________________________ under this national program, which operates across all Canadian provinces, and services will be marketed and delivered primarily within the assigned territory.</Text>
      <Text style={styles.paragraph}>The Contractor's role includes: customer outreach and acquisition, marketing of Company services, customer account management, and post-customs-clearance pickup and distribution coordination within the assigned territory, as further described in the Standard Operating Process (Schedule B).</Text>
      <Text style={styles.paragraph}>A Contractor may be assigned an additional province, subject to written approval from the Company and the Multi-Province Override terms in Schedule A (Section 3.6), where an existing top-performing Contractor expands into a new, currently-unserved territory rather than the Company recruiting a separate new Contractor for it.</Text>
      <Text style={styles.paragraph}>Customs clearance itself is performed centrally by the Company; the Contractor's physical role begins after goods are released from customs.</Text>

      {/* 2.3 */}
      <Text style={styles.sectionTitle}>2.3 Compensation</Text>
      <Text style={styles.paragraph}>The Contractor is compensated solely through commission and incentive payments as set out in the Commission & Incentive Plan (Schedule A). No base salary or minimum guaranteed payment is provided under this Agreement, consistent with the Contractor's independent contractor status under Section 2.1.</Text>
      <Text style={styles.paragraph}>Commission is calculated and paid bi-weekly in arrears, within 5 business days of each pay-period end, based on confirmed, invoiced, and collected freight revenue (i.e., revenue Consylion has actually received from the customer).</Text>
      <Text style={styles.paragraph}>If a customer's payment is subsequently reversed, refunded, or written off as bad debt within 60 days of the original transaction, the corresponding commission and bonus amounts will be deducted (clawed back) from the Contractor's next scheduled payment.</Text>
      <Text style={styles.paragraph}>The Company reserves the right to amend the Commission & Incentive Plan prospectively with _______ days' written notice; amendments will not apply retroactively to revenue already earned.</Text>

      {/* 2.4 */}
      <Text style={styles.sectionTitle}>2.4 Customer & Data Ownership</Text>
      <Text style={styles.paragraph}>All customer relationships, leads, accounts, contact information, and shipment history generated by the Contractor in the course of this engagement are and remain the sole property of the Company, both during and after the term of this Agreement.</Text>
      <Text style={styles.paragraph}>The Contractor will use Company-provided or Company-approved systems (CRM, order forms, communication templates) to record all customer interactions, and will not maintain a separate, personal customer database for Company customers.</Text>
      <Text style={styles.paragraph}>Upon termination of this Agreement for any reason, the Contractor will provide the Company with full records of all customer accounts, communications, and pipeline activity, and will cease all use of that customer data.</Text>

      {/* 2.5 & 2.6 */}
      <Text style={styles.sectionTitle}>2.5 Marketing & Brand Use</Text>
      <Text style={styles.paragraph}>The Contractor will represent the Company using only Company-approved branding, marketing materials, and messaging, and will not make representations, promises, or pricing commitments on the Company's behalf beyond what is authorized in writing.</Text>

      <Text style={styles.sectionTitle}>2.6 Handling of Goods</Text>
      <Text style={styles.paragraph}>The Contractor will collect goods from the Company-designated customs release point and coordinate handoff/distribution to the customer, exercising reasonable care for the goods while in the Contractor's possession.</Text>
      <Text style={styles.paragraph}>The Contractor will maintain proof of pickup and proof of delivery/handoff for every shipment handled, per the Standard Operating Process (Schedule B).</Text>
      <Text style={styles.paragraph}>This pickup/distribution function is an interim arrangement pending the Company's engagement of a dedicated last-mile distribution partner, at which point this Section may be removed by written amendment.</Text>

      {/* 2.7 & 2.8 */}
      <Text style={styles.sectionTitle}>2.7 Confidentiality</Text>
      <Text style={styles.paragraph}>The Contractor will keep confidential all non-public information of the Company, including customer lists, pricing, rate structures, business plans, and vendor relationships, both during and after the term of this Agreement, and will use such information solely to perform services under this Agreement.</Text>

      <Text style={styles.sectionTitle}>2.8 Non-Solicitation (Customers & Personnel)</Text>
      <Text style={styles.paragraph}>During the term of this Agreement and for 24 months following its termination, the Contractor will not, directly or indirectly, solicit or accept business from any customer the Contractor serviced or had access to through the Company, for the purpose of providing competing freight forwarding, logistics, or customs brokerage services.</Text>
      <Text style={styles.paragraph}>During the term of this Agreement and for 24 months following its termination, the Contractor will not solicit any other Consylion representative, employee, or contractor to leave their engagement with the Company.</Text>

      {/* 2.9 */}
      <Text style={styles.sectionTitle}>2.9 Restrictive Covenant (Limited Non-Competition)</Text>
      <Text style={styles.paragraph}>During the term of this Agreement and for 24 months following its termination, the Contractor will not, within __________________________ (excluding Ontario), own, operate, or hold a controlling interest in a business that directly competes with the Company's Canada–Nigeria freight forwarding services.</Text>
      <Text style={styles.paragraph}>This clause does not apply to Contractors based in Ontario, where non-competition covenants for individuals providing services are void by statute (Employment Standards Act, 2000, as amended). It also does not restrict the Contractor from employment or business activity outside the Canada–Nigeria freight forwarding niche.</Text>
      <Text style={styles.note}>Drafting note: 24 months is longer than the 12-month version and closer to the outer edge of what Canadian courts have upheld for sales-type restrictive covenants. Have provincial counsel confirm 24 months is defensible in each specific province.</Text>

      {/* 2.10, 2.11, 2.12 */}
      <Text style={styles.sectionTitle}>2.10 Consequences of Breach</Text>
      <Text style={styles.paragraph}>A breach of Sections 2.4 (Customer & Data Ownership), 2.7 (Confidentiality), 2.8 (Non-Solicitation), or 2.9 (Restrictive Covenant) may cause harm to the Company that is difficult to quantify in money alone. The Company may seek injunctive relief (a court order to stop the breach) in addition to damages, without needing to prove that monetary compensation would be inadequate.</Text>
      <Text style={styles.paragraph}>The Contractor acknowledges that a court finding any restriction in this Agreement to be broader than reasonably necessary may modify ("blue-pencil") or void that specific restriction, and that such a finding does not invalidate the remainder of the Agreement.</Text>
      <Text style={styles.paragraph}>Nothing in this Section limits any statutory remedy available to the Company under applicable provincial law, including claims for breach of fiduciary duty where applicable.</Text>
      
      <Text style={styles.sectionTitle}>2.11 Term & Termination</Text>
      <Text style={styles.paragraph}>This Agreement may be terminated by either party with _______ days' written notice, or immediately by the Company for material breach, including breach of Sections 2.4, 2.7, 2.8, or 2.9.</Text>
      <Text style={styles.paragraph}>Commission earned on revenue confirmed and paid prior to the termination date remains payable per Schedule A's standard payment terms; commission on revenue not yet confirmed as of the termination date is not owed unless otherwise agreed in writing.</Text>

      <Text style={styles.sectionTitle}>2.12 Governing Law</Text>
      <Text style={styles.paragraph}>This Agreement is governed by the laws of the Province of __________________________ and the federal laws of Canada applicable therein.</Text>

      {/* SIGNATURES */}
      <Text style={styles.sectionTitle}>2.13 Signatures</Text>
      <View style={styles.signatureBlock}>
        <View style={styles.signatureColumn}>
          <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>For Consylion Global Logistics Inc.:</Text>
          <Text>Name: Jane Alexander, Founder & Group CEO</Text>
          <View style={styles.signatureLine} />
          <Text style={{ marginTop: 5 }}>Signature</Text>
          <View style={styles.signatureLine} />
          <Text style={{ marginTop: 5 }}>Date</Text>
        </View>
        <View style={styles.signatureColumn}>
          <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>Contractor:</Text>
          <Text>Name: __________________________________</Text>
          <View style={styles.signatureLine} />
          <Text style={{ marginTop: 5 }}>Signature</Text>
          <View style={styles.signatureLine} />
          <Text style={{ marginTop: 5 }}>Date</Text>
        </View>
      </View>
      
    </Page>
  </Document>
);

export default ContractPDF;