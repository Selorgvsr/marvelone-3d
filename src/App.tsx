import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import Residential from "./pages/Residential";
import ThreeDPrinting from "./pages/ThreeDPrinting";
import ConstructionTech from "./pages/ConstructionTech";
import MidRise from "./pages/MidRise";
import HighRise from "./pages/HighRise";
import Interior from "./pages/Interior";
import OrganicHomes from "./pages/OrganicHomes";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import AboutUs from "./pages/AboutUs";
import Sustainability from "./pages/Sustainability";
import Safety from "./pages/Safety";
import TermsConditions from "./pages/TermsConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/residential" element={<Residential />} />
          <Route path="/3d-printing-home" element={<ThreeDPrinting />} />
          <Route path="/construction-tech" element={<ConstructionTech />} />
          <Route path="/mid-rise" element={<MidRise />} />
          <Route path="/high-rise" element={<HighRise />} />
          <Route path="/interior" element={<Interior />} />
          <Route path="/organic-homes" element={<OrganicHomes />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
