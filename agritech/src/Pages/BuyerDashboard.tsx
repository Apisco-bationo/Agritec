import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart, Package, TrendingUp, Clock, MessageSquare, Leaf } from "lucide-react";

const BuyerDashboard = () => {
  const navigate = useNavigate();

  const stats = [
    { label: "Commandes en cours", value: "5", icon: Clock, color: "text-argitec-orange" },
    { label: "Commandes livrées", value: "23", icon: Package, color: "text-argitec-green" },
    { label: "Producteurs suivis", value: "12", icon: TrendingUp, color: "text-primary" },
    { label: "Produits favoris", value: "8", icon: ShoppingCart, color: "text-success" },
  ];

  const recentOrders = [
    { id: 1, product: "Maïs", producer: "Kouadio", quantity: "20 sacs", status: "En route" },
    { id: 2, product: "Tomates", producer: "Aya", quantity: "50 kg", status: "En attente" },
    { id: 3, product: "Bananes", producer: "Konan", quantity: "100 régimes", status: "Livré" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-argitec-green/5 via-background to-argitec-orange/5">
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-argitec-orange to-argitec-green rounded-full flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-argitec-orange to-argitec-green bg-clip-text text-transparent">
              Argitec
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="default"
              className="bg-argitec-orange hover:bg-argitec-orange/90"
              onClick={() => navigate("/marketplace")}
            >
              Explorer le Marketplace
            </Button>
            <Button variant="ghost" onClick={() => navigate("/auth")}>
              Déconnexion
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div>
          <h1 className="text-4xl font-bold">Tableau de bord Acheteur</h1>
          <p className="text-muted-foreground mt-2">Gérez vos commandes et découvrez de nouveaux produits</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <Card key={stat.label} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Commandes récentes</CardTitle>
            <CardDescription>Suivez l'état de vos commandes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors"
                >
                  <div className="space-y-1">
                    <p className="font-medium">{order.product}</p>
                    <p className="text-sm text-muted-foreground">
                      Producteur: {order.producer} • {order.quantity}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      order.status === "Livré"
                        ? "bg-success/10 text-success"
                        : order.status === "En route"
                        ? "bg-argitec-orange/10 text-argitec-orange"
                        : "bg-argitec-green/10 text-argitec-green"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Nouveaux producteurs</CardTitle>
              <CardDescription>Découvrez de nouveaux fournisseurs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {["Kouassi - Abidjan", "Amani - Bouaké", "Adjoua - San-Pedro"].map((producer) => (
                  <div key={producer} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <p className="font-medium">{producer}</p>
                    <Button size="sm" variant="outline">
                      Voir profil
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Produits tendance</CardTitle>
              <CardDescription>Les plus demandés cette semaine</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {["Tomates fraîches", "Bananes plantain", "Manioc"].map((product) => (
                  <div key={product} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <p className="font-medium">{product}</p>
                    <Button size="sm" className="bg-argitec-orange hover:bg-argitec-orange/90">
                      Acheter
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Button
        className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-2xl bg-argitec-green hover:bg-argitec-green/90"
        onClick={() => window.open("https://wa.me/2250768744768", "_blank")}
      >
        <MessageSquare className="w-6 h-6" />
      </Button>
    </div>
  );
};

export default BuyerDashboard;
