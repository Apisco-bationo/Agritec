import { MessageCircle, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface Product {
  id: string;
  name: string;
  quantity: string;
  price: string;
  seller: string;
  location: string;
  audioUrl: string | null;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const handleWhatsApp = () => {
    window.open(`https://wa.me/?text=Bonjour, je suis intéressé par votre ${product.name}`, '_blank');
  };

  return (
    <Card className="overflow-hidden border-2 hover:border-primary/50 transition-all hover:shadow-lg">
      <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-2">🌾</div>
          <div className="text-sm font-medium text-muted-foreground">Photo à venir</div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <MapPin className="h-4 w-4" />
            <span>{product.location}</span>
          </div>
          <p className="text-sm text-muted-foreground">Par {product.seller}</p>
        </div>

        <div className="mb-4 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Quantité</span>
            <span className="font-semibold">{product.quantity}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Prix</span>
            <span className="text-xl font-bold text-primary">{product.price}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button 
            className="flex-1 gap-2"
            onClick={handleWhatsApp}
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </Button>
          <Button variant="outline" size="icon">
            <Phone className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;
