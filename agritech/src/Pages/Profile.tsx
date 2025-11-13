import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, MapPin, Phone, MessageSquare, Package, Star, Leaf } from "lucide-react";

const Profile = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // Mock data - would come from backend
  const producer = {
    name: "Kouadio",
    location: "Bouaké, Côte d'Ivoire",
    phone: "0768744768",
    rating: 4.8,
    totalSales: 234,
    joinedDate: "Janvier 2024",
    products: [
      { id: 1, name: "Maïs", price: "10,000 FCFA/sac", available: true },
      { id: 2, name: "Riz local", price: "15,000 FCFA/sac", available: true },
      { id: 3, name: "Arachides", price: "8,000 FCFA/sac", available: false },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-argitec-orange/5 via-background to-argitec-green/5">
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-argitec-orange to-argitec-green rounded-full flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-argitec-orange to-argitec-green bg-clip-text text-transparent">
              Argitec
            </span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        <Card className="shadow-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto w-24 h-24 bg-gradient-to-br from-argitec-orange to-argitec-green rounded-full flex items-center justify-center text-4xl mb-4">
              👨‍🌾
            </div>
            <CardTitle className="text-3xl">{producer.name}</CardTitle>
            <CardDescription className="text-lg">
              <div className="flex items-center justify-center gap-2 mt-2">
                <MapPin className="w-4 h-4" />
                {producer.location}
              </div>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-center gap-1 text-argitec-orange mb-2">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="text-2xl font-bold">{producer.rating}</span>
                </div>
                <p className="text-sm text-muted-foreground">Note moyenne</p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-argitec-green mb-2">{producer.totalSales}</div>
                <p className="text-sm text-muted-foreground">Ventes réussies</p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-primary mb-2">{producer.joinedDate}</div>
                <p className="text-sm text-muted-foreground">Membre depuis</p>
              </div>
            </div>

            <div className="space-y-4">
              <Button
                className="w-full bg-argitec-green hover:bg-argitec-green/90"
                size="lg"
                onClick={() =>
                  window.open(
                    `https://wa.me/225${producer.phone}?text=Bonjour ${producer.name}, je suis intéressé par vos produits`,
                    "_blank"
                  )
                }
              >
                <MessageSquare className="w-5 h-5 mr-2" />
                Envoyer un message WhatsApp
              </Button>
              <Button variant="outline" className="w-full" size="lg">
                <Phone className="w-5 h-5 mr-2" />
                Appeler: {producer.phone}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5" />
              Produits disponibles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {producer.products.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{product.price}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      product.available
                        ? "bg-success/10 text-success"
                        : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    {product.available ? "Disponible" : "Épuisé"}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Profile;
