import { Toaster } from "@/composants/UI/toaster";
import { Toaster as Sonner } from "@/composants/UI/sonner";
import { TooltipProvider } from "@/composants/UI/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";
import Index from "./Pages/Index";
import Auth from "./Pages/Auth";
import Register from "./Pages/Register";
import ProducerDashboard from "./Pages/ProducerDashboard";
import BuyerDashboard from "./Pages/BuyerDashboard";
import Marketplace from "./Pages/Marketplace";
import PublishProduct from "./Pages/PublishProduct";
import Profile from "./Pages/Profile";
import NotFound from "./Pages/NotFound";

const queryClient = new QueryClient();

// Navigation Bar Component
const NavBar = () => {
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top" style={{ borderBottom: "2px solid #d1fae5" }}>
      <div className="container-fluid">
        <a 
          className="navbar-brand fw-bold ps-3" 
          style={{ fontSize: "1.5rem", color: "#047857" }}
          onClick={() => navigate("/")}
          role="button"
        >
          🌾 Argitec
        </a>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <Menu size={24} />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto pe-3">
            <li className="nav-item">
              <a 
                className="nav-link fw-500" 
                onClick={() => navigate("/")}
                role="button"
              >
                Accueil
              </a>
            </li>
            <li className="nav-item">
              <a 
                className="nav-link fw-500" 
                onClick={() => navigate("/marketplace")}
                role="button"
              >
                Marketplace
              </a>
            </li>
            <li className="nav-item ms-2">
              <button 
                className="btn btn-sm fw-bold px-4"
                style={{ background: "#10b981", color: "white" }}
                onClick={() => navigate("/register")}
              >
                S'inscrire
              </button>
            </li>
            <li className="nav-item ms-2">
              <button 
                className="btn btn-sm fw-bold px-4"
                style={{ border: "2px solid #10b981", color: "#10b981" }}
                onClick={() => navigate("/auth")}
              >
                Connexion
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/register" element={<Register />} />
          <Route path="/producer-dashboard" element={<ProducerDashboard />} />
          <Route path="/buyer-dashboard" element={<BuyerDashboard />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/publish-product" element={<PublishProduct />} />
          <Route path="/profile/:id" element={<Profile />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;