import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Platform from "./pages/Platform.tsx";
import Services from "./pages/Services.tsx";
import Industries from "./pages/Industries.tsx";
import CaseStudies from "./pages/CaseStudies.tsx";
import About from "./pages/About.tsx";
import BusinessAccounts from "./pages/BusinessAccounts.tsx";
import Insights from "./pages/Insights.tsx";
import Contact from "./pages/Contact.tsx";
import Track from "./pages/Track.tsx";
import NotFound from "./pages/NotFound.tsx";
import ScrollToTop from "./components/layout/ScrollToTop.tsx";
import CursorTracker from "./components/layout/CursorTracker.tsx";
import Legal from "./pages/Legal.tsx";
import Auth from "./pages/app/Auth.tsx";
import Dashboard from "./pages/app/Dashboard.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";
import AdminRoute from "./components/AdminRoute.tsx";
import AdminShipments from "./pages/app/admin/AdminShipments.tsx";
import AdminDashboard from "./pages/app/admin/AdminDashboard.tsx";
import AdminRates from "./pages/app/admin/AdminRates.tsx";
import Shipments from "./pages/app/Shipments.tsx";
import ShipmentDetails from "./pages/app/ShipmentDetails.tsx";
import TrackShipment from "./pages/app/TrackShipment.tsx";
import Quote from "./pages/app/Quote.tsx";
import Invoices from "./pages/app/Invoices.tsx";
import Settings from "./pages/app/Settings.tsx";
import Careers from "./pages/Careers.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <CursorTracker />
      <BrowserRouter>
        <ScrollToTop />
        
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/services" element={<Services />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/about" element={<About />} />
          <Route path="/business-accounts" element={<BusinessAccounts />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/track" element={<Track />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="*" element={<NotFound />} />
          {/* Application */}
          <Route path="/app/auth" element={<Auth />} />
          {/* Optional: Redirect legacy or direct /app/login paths */}
          <Route path="/app/login" element={<Auth defaultView="login" />} />
          <Route path="/app/register" element={<Auth defaultView="register" />} />
          <Route path="/app/verify" element={<Auth defaultView="verify" />} />
          
          <Route path="/app/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/app/shipments" element={<ProtectedRoute><Shipments /></ProtectedRoute>} />
          <Route path="/app/shipments/:id" element={<ProtectedRoute><ShipmentDetails /></ProtectedRoute>} />
          <Route path="/app/track" element={<ProtectedRoute><TrackShipment /></ProtectedRoute>} />
          <Route path="/app/quote" element={<ProtectedRoute><Quote /></ProtectedRoute>} />
          <Route path="/app/invoices" element={<ProtectedRoute><Invoices /></ProtectedRoute>} />
          <Route path="/app/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
          <Route path="/app/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/app/admin/shipments" element={<AdminRoute><AdminShipments /></AdminRoute>} />
          <Route path="/app/admin/rates" element={<AdminRoute><AdminRates /></AdminRoute>} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
