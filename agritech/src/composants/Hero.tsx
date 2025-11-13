import { Button } from "@/components/ui/button";
import { Mic, MessageSquare } from "lucide-react";

interface HeroProps {
  onStartDemo: () => void;
}

const Hero = ({ onStartDemo }: HeroProps) => {
  return (
    <section className="hero-section">
      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center text-white">
            <div className="mb-4">
              <MessageSquare className="me-2" size={20} />
              <span className="fw-medium">Parlez dans votre langue, on s'occupe du reste</span>
            </div>
            
            <h1 className="display-3 fw-bold mb-4">
              Vendez vos produits avec{" "}
              <span style={{ color: "#34d399" }}>votre voix</span>
            </h1>
            
            <p className="fs-5 mb-5 opacity-90">
              La première plateforme agricole qui comprend et parle votre langue.
              Pas besoin de savoir lire ou écrire. Juste parler.
            </p>

            <div className="d-flex flex-wrap gap-3 justify-content-center mb-5">
              <Button 
                className="btn btn-light fw-bold px-5 py-3 d-flex gap-2 align-items-center"
                onClick={onStartDemo}
              >
                <Mic size={20} />
                Commencer avec ma voix
              </Button>
              <Button 
                className="btn btn-outline-light fw-bold px-5 py-3"
              >
                Voir la démo
              </Button>
            </div>

            <div className="d-flex flex-wrap justify-content-center gap-4" style={{ opacity: 0.8 }}>
              <div className="d-flex align-items-center gap-2">
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#34d399" }} />
                <span>Français</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#34d399" }} />
                <span>Dioula</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#34d399" }} />
                <span>Baoulé</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#34d399" }} />
                <span>Bété</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
