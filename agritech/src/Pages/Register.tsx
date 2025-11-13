import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Leaf, ShoppingBag, Sprout } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Register = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [userType, setUserType] = useState<"producer" | "buyer" | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    location: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Inscription réussie !",
      description: "Bienvenue sur Argitec",
    });
    
    if (userType === "producer") {
      navigate("/producer-dashboard");
    } else {
      navigate("/buyer-dashboard");
    }
  };

  if (!userType) {
    return (
      <div className="min-h-100 d-flex align-items-center justify-content-center p-4" style={{ background: "#f9fafb" }}>
        <div className="w-100" style={{ maxWidth: "1000px" }}>
          <div className="text-center mb-5">
            <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3" style={{ width: "80px", height: "80px", background: "linear-gradient(135deg, #10b981, #047857)" }}>
              <Leaf size={40} color="white" />
            </div>
            <h1 className="display-4 fw-bold mb-3" style={{ color: "#047857" }}>
              Rejoignez Argitec
            </h1>
            <p className="fs-5" style={{ color: "#6b7280" }}>
              Choisissez votre profil pour commencer
            </p>
          </div>

          <div className="row g-4 justify-content-center mb-4">
            <div className="col-md-6">
              <div 
                className="card cursor-pointer h-100"
                style={{ border: "2px solid #10b981", cursor: "pointer", transition: "all 0.3s" }}
                onClick={() => setUserType("producer")}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-8px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
              >
                <div className="card-body text-center">
                  <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3" style={{ width: "64px", height: "64px", background: "#d1fae5" }}>
                    <Sprout size={32} color="#047857" />
                  </div>
                  <h5 className="card-title fw-bold">Je suis Producteur 🌾</h5>
                  <p className="card-text mb-3" style={{ color: "#6b7280" }}>
                    Vendez vos produits agricoles directement aux acheteurs professionnels
                  </p>
                  <ul style={{ textAlign: "left", color: "#6b7280", fontSize: "0.9rem" }}>
                    <li>✓ Publiez vos produits facilement</li>
                    <li>✓ Gérez vos stocks en temps réel</li>
                    <li>✓ Accédez à un large réseau d'acheteurs</li>
                    <li>✓ Suivez vos ventes et statistiques</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div 
                className="card cursor-pointer h-100"
                style={{ border: "2px solid #10b981", cursor: "pointer", transition: "all 0.3s" }}
                onClick={() => setUserType("buyer")}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-8px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
              >
                <div className="card-body text-center">
                  <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3" style={{ width: "64px", height: "64px", background: "#d1fae5" }}>
                    <ShoppingBag size={32} color="#047857" />
                  </div>
                  <h5 className="card-title fw-bold">Je suis Acheteur 🏪</h5>
                  <p className="card-text mb-3" style={{ color: "#6b7280" }}>
                    Trouvez des produits frais directement auprès des producteurs locaux
                  </p>
                  <ul style={{ textAlign: "left", color: "#6b7280", fontSize: "0.9rem" }}>
                    <li>✓ Accédez à un large catalogue de produits</li>
                    <li>✓ Contactez directement les producteurs</li>
                    <li>✓ Comparez les prix et la qualité</li>
                    <li>✓ Organisez vos commandes facilement</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button 
              className="btn btn-link fw-bold"
              onClick={() => navigate("/auth")}
            >
              Déjà inscrit ? Se connecter
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-100 d-flex align-items-center justify-content-center p-4" style={{ background: "#f9fafb" }}>
      <div className="card w-100" style={{ maxWidth: "450px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}>
        <div className="card-body">
          <h5 className="card-title text-center mb-2 fw-bold">
            Inscription {userType === "producer" ? "Producteur" : "Acheteur"}
          </h5>
          <p className="text-center mb-4" style={{ color: "#6b7280" }}>
            Remplissez vos informations pour créer votre compte
          </p>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-bold">Nom complet</label>
              <input
                type="text"
                className="form-control"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                style={{ border: "2px solid #e5e7eb" }}
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">Téléphone</label>
              <input
                type="tel"
                className="form-control"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                style={{ border: "2px solid #e5e7eb" }}
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">Email</label>
              <input
                type="email"
                className="form-control"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                style={{ border: "2px solid #e5e7eb" }}
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">Localisation</label>
              <input
                type="text"
                className="form-control"
                placeholder="Ville, Région"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
                style={{ border: "2px solid #e5e7eb" }}
              />
            </div>
            <div className="mb-4">
              <label className="form-label fw-bold">Mot de passe</label>
              <input
                type="password"
                className="form-control"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                style={{ border: "2px solid #e5e7eb" }}
              />
            </div>
            <div className="d-grid gap-2">
              <button type="submit" className="btn btn-primary fw-bold" style={{ background: "#10b981", border: "none" }}>
                Créer mon compte
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary fw-bold"
                onClick={() => setUserType(null)}
              >
                Retour
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
