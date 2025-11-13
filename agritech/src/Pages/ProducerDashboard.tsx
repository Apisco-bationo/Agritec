import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, MessageSquare, Package, Plus, TrendingUp, Cloud, Leaf } from "lucide-react";

const ProducerDashboard = () => {
  const navigate = useNavigate();

  const stats = [
    { label: "Vues totales", value: "1,234", icon: Eye, color: "text-argitec-orange" },
    { label: "Messages", value: "45", icon: MessageSquare, color: "text-argitec-green" },
    { label: "Produits publiés", value: "12", icon: Package, color: "text-primary" },
    { label: "Ventes ce mois", value: "8", icon: TrendingUp, color: "text-success" },
  ];

  const suggestions = [
    { product: "Tomates", demand: "Haute", region: "Abidjan" },
    { product: "Bananes plantain", demand: "Moyenne", region: "Yamoussoukro" },
    { product: "Manioc", demand: "Haute", region: "Bouaké" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-argitec-orange/5 via-background to-argitec-green/5">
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
            <Button variant="outline" onClick={() => navigate("/marketplace")}>
              Marketplace
            </Button>
            <Button variant="ghost" onClick={() => navigate("/auth")}>
              Déconnexion
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold">Tableau de bord Producteur</h1>
            <p className="text-muted-foreground mt-2">Bienvenue sur votre espace producteur</p>
          </div>
          <Button
            onClick={() => navigate("/publish-product")}
            className="bg-argitec-orange hover:bg-argitec-orange/90"
            size="lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            Publier un produit
          </Button>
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

        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Cloud className="w-5 h-5 text-primary" />
                <CardTitle>Météo locale</CardTitle>
              </div>
              <CardDescription>Korhogo, Côte d'Ivoire</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-5xl font-bold">28°C</p>
                  <p className="text-muted-foreground mt-2">☀️ Ensoleillé</p>
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>Humidité: 65%</p>
                  <p>Vent: 12 km/h</p>
                  <p>Précipitations: 0%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Suggestions IA – Produits demandés</CardTitle>
              <CardDescription>Cette semaine</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {suggestions.map((item) => (
                  <div
                    key={item.product}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{item.product}</p>
                      <p className="text-sm text-muted-foreground">{item.region}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        item.demand === "Haute"
                          ? "bg-argitec-orange/10 text-argitec-orange"
                          : "bg-argitec-green/10 text-argitec-green"
                      }`}
                    >
                      {item.demand}
                    </span>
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

export default ProducerDashboard;
