import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Leaf, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Auth = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - in production, validate against backend
    if (email && password) {
      toast({
        title: "Connexion réussie",
        description: "Bienvenue sur Argitec",
      });
      // Mock: redirect based on email (in production, check user type from backend)
      if (email.includes("producer")) {
        navigate("/producer-dashboard");
      } else {
        navigate("/buyer-dashboard");
      }
    }
  };

  return (
    <div className="min-h-100 d-flex align-items-center justify-content-center p-4" style={{ background: "#f9fafb" }}>
      <div className="card w-100" style={{ maxWidth: "450px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}>
        <div className="card-body text-center pt-5 pb-4">
          <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4" style={{ width: "80px", height: "80px", background: "linear-gradient(135deg, #10b981, #047857)" }}>
            <Leaf size={40} color="white" />
          </div>
          <h2 className="fw-bold mb-2" style={{ color: "#047857", fontSize: "2rem" }}>
            Argitec
          </h2>
          <p style={{ color: "#6b7280" }}>
            La plateforme intelligente de mise en relation agricole
          </p>
        </div>
        
        <div className="card-body pt-0">
          <form onSubmit={handleLogin} className="mb-4">
            <div className="mb-3">
              <label className="form-label fw-bold">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ border: "2px solid #e5e7eb" }}
              />
            </div>
            <div className="mb-4">
              <label className="form-label fw-bold">Mot de passe</label>
              <input
                type="password"
                className="form-control"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ border: "2px solid #e5e7eb" }}
              />
            </div>
            <button type="submit" className="btn btn-primary w-100 fw-bold" style={{ background: "#10b981", border: "none", padding: "0.75rem" }}>
              Se connecter
            </button>
          </form>

          <div className="d-flex align-items-center mb-4">
            <hr className="flex-grow-1" />
            <span className="px-3" style={{ color: "#6b7280", fontSize: "0.85rem" }}>OU</span>
            <hr className="flex-grow-1" />
          </div>

          <button
            className="btn btn-outline-success w-100 fw-bold mb-3"
            style={{ borderColor: "#10b981", color: "#10b981" }}
            onClick={() => navigate("/register")}
          >
            Créer un compte
          </button>

          <div className="text-center">
            <p className="mb-2" style={{ color: "#6b7280", fontSize: "0.9rem" }}>Besoin d'aide ?</p>
            <button
              className="btn btn-link fw-bold text-decoration-none"
              style={{ color: "#10b981" }}
              onClick={() => window.open("https://wa.me/2250768744768", "_blank")}
            >
              <Phone size={18} className="me-2" />
              Contacter sur WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
