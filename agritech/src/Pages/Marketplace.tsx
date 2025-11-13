import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Phone, MessageSquare, Leaf } from "lucide-react";

const Marketplace = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const products = [
    {
      id: 1,
      name: "Maïs",
      price: "10,000 FCFA/sac",
      quantity: "20 sacs",
      producer: "Kouadio",
      location: "Bouaké",
      phone: "0768744768",
      image: "🌽",
    },
    {
      id: 2,
      name: "Tomates fraîches",
      price: "500 FCFA/kg",
      quantity: "100 kg",
      producer: "Aya",
      location: "Abidjan",
      phone: "0768744768",
      image: "🍅",
    },
    {
      id: 3,
      name: "Bananes plantain",
      price: "15,000 FCFA/régime",
      quantity: "50 régimes",
      producer: "Konan",
      location: "Yamoussoukro",
      phone: "0768744768",
      image: "🍌",
    },
    {
      id: 4,
      name: "Manioc",
      price: "8,000 FCFA/sac",
      quantity: "30 sacs",
      producer: "Adjoua",
      location: "San-Pedro",
      phone: "0768744768",
      image: "🥔",
    },
    {
      id: 5,
      name: "Ignames",
      price: "12,000 FCFA/sac",
      quantity: "25 sacs",
      producer: "Kouassi",
      location: "Korhogo",
      phone: "0768744768",
      image: "🍠",
    },
    {
      id: 6,
      name: "Aubergines",
      price: "600 FCFA/kg",
      quantity: "80 kg",
      producer: "Amani",
      location: "Bouaké",
      phone: "0768744768",
      image: "🍆",
    },
  ];

  return (
    <div className="min-h-100" style={{ background: "#f9fafb" }}>
      <main className="container-fluid py-5">
        <div className="row justify-content-center mb-5">
          <div className="col-lg-10 text-center">
            <h1 className="display-4 fw-bold mb-3" style={{ color: "#1f2937" }}>
              Marketplace Agricole
            </h1>
            <p className="fs-5" style={{ color: "#6b7280" }}>
              Découvrez des produits frais directement des producteurs locaux
            </p>
          </div>
        </div>

        <div className="row justify-content-center mb-5">
          <div className="col-lg-6">
            <div className="input-group input-group-lg">
              <span className="input-group-text" style={{ background: "white", border: "2px solid #e5e7eb" }}>
                <Search size={20} style={{ color: "#6b7280" }} />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Rechercher par produit, région, ou producteur..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: "2px solid #e5e7eb" }}
              />
            </div>
          </div>
        </div>

        <div className="row g-4 justify-content-center">
          {products.map((product) => (
            <div key={product.id} className="col-md-6 col-lg-4">
              <div 
                className="card product-card h-100"
                style={{ 
                  border: "none",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
                }}
              >
                <div 
                  className="d-flex align-items-center justify-content-center fs-1 py-4"
                  style={{ background: "#d1fae5", height: "160px" }}
                >
                  {product.image}
                </div>
                <div className="card-body flex-grow-1">
                  <h5 className="card-title fw-bold" style={{ color: "#1f2937" }}>
                    {product.name}
                  </h5>
                  <p className="card-text d-flex align-items-center gap-2" style={{ color: "#6b7280", fontSize: "0.9rem" }}>
                    <MapPin size={16} />
                    {product.location} • {product.producer}
                  </p>
                  <div className="mt-3 mb-3">
                    <div className="d-flex justify-content-between mb-2">
                      <span style={{ color: "#6b7280" }}>Prix:</span>
                      <span className="fw-bold" style={{ color: "#10b981" }}>
                        {product.price}
                      </span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span style={{ color: "#6b7280" }}>Quantité:</span>
                      <span className="fw-medium">{product.quantity}</span>
                    </div>
                  </div>
                </div>
                <div className="card-footer bg-white border-top-0 pt-3">
                  <div className="d-grid gap-2">
                    <button
                      className="btn fw-bold text-white d-flex align-items-center justify-content-center gap-2"
                      style={{ background: "#10b981" }}
                      onClick={() =>
                        window.open(
                          `https://wa.me/225${product.phone}?text=Bonjour, je suis intéressé par votre ${product.name}`,
                          "_blank"
                        )
                      }
                    >
                      <MessageSquare size={18} />
                      WhatsApp
                    </button>
                    <button
                      className="btn btn-outline-primary fw-bold"
                      onClick={() => navigate(`/profile/${product.id}`)}
                    >
                      Voir profil
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Button
        className="btn btn-success rounded-circle position-fixed"
        style={{
          bottom: "24px",
          right: "24px",
          width: "56px",
          height: "56px",
          zIndex: 50,
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        }}
        onClick={() => window.open("https://wa.me/2250768744768", "_blank")}
      >
        <MessageSquare size={24} />
      </Button>
    </div>
  );
};

export default Marketplace;
