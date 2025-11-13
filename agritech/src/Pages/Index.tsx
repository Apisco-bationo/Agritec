import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Leaf, ShoppingBag, Sprout, MessageSquare, TrendingUp, Shield } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Sprout,
      title: "Pour les Producteurs",
      description: "Publiez vos produits, gérez vos stocks et accédez à un large réseau d'acheteurs professionnels",
      color: "text-success",
    },
    {
      icon: ShoppingBag,
      title: "Pour les Acheteurs",
      description: "Trouvez des produits frais locaux, contactez directement les producteurs et organisez vos commandes",
      color: "text-success",
    },
    {
      icon: MessageSquare,
      title: "Contact Direct",
      description: "Communiquez facilement via WhatsApp pour négocier et finaliser vos transactions",
      color: "text-success",
    },
    {
      icon: TrendingUp,
      title: "Marketplace Dynamique",
      description: "Découvrez les tendances, suivez les prix du marché et optimisez vos ventes",
      color: "text-success",
    },
    {
      icon: Shield,
      title: "Plateforme Sécurisée",
      description: "Profils vérifiés, évaluations et système de confiance pour des transactions sereines",
      color: "text-success",
    },
  ];

  return (
    <div className="min-h-100">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <div className="mb-4">
                <Leaf className="me-2" size={24} style={{ color: "white" }} />
                <span className="text-white fw-medium">Plateforme Ivoirienne</span>
              </div>
              <h1 className="display-3 fw-bold text-white mb-4">
                Argitec
              </h1>
              <p className="fs-5 text-white mb-3 opacity-90">
                La plateforme intelligente de mise en relation agricole
              </p>
              <p className="fs-6 text-white opacity-80 mb-5">
                Connectez producteurs et acheteurs professionnels en Côte d'Ivoire
              </p>
              <div className="d-flex flex-wrap gap-3 justify-content-center">
                <Button
                  className="btn btn-light fw-bold px-5 py-3"
                  onClick={() => navigate("/register")}
                >
                  Commencer maintenant
                </Button>
                <Button
                  className="btn btn-outline-light fw-bold px-5 py-3"
                  onClick={() => navigate("/marketplace")}
                >
                  Explorer le Marketplace
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="feature-section">
        <div className="container-fluid">
          <div className="row justify-content-center mb-5">
            <div className="col-lg-8 text-center">
              <h2 className="display-4 fw-bold mb-4" style={{ color: "#1f2937" }}>
                Une plateforme complète pour l'agriculture
              </h2>
              <p className="fs-5" style={{ color: "#6b7280" }}>
                Facilitez vos échanges commerciaux agricoles avec nos outils intelligents
              </p>
            </div>
          </div>

          <div className="row g-4">
            {features.map((feature, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div className="feature-card">
                  <feature.icon className={`feature-icon ${feature.color} mb-3`} size={32} />
                  <h3 className="h5 fw-bold mb-3" style={{ color: "#1f2937" }}>
                    {feature.title}
                  </h3>
                  <p className="text-muted">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5" style={{ background: "linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.1))" }}>
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h2 className="display-4 fw-bold mb-4" style={{ color: "#1f2937" }}>Prêt à commencer ?</h2>
              <p className="fs-5 mb-5" style={{ color: "#6b7280" }}>
                Rejoignez des centaines de producteurs et acheteurs qui utilisent déjà Argitec
              </p>
              <Button
                className="btn btn-primary fw-bold px-5 py-3"
                onClick={() => navigate("/register")}
              >
                Créer mon compte gratuitement
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Button */}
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

export default Index;
