import { Mic, MessageSquare, ShoppingBag, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

const FeatureSection = () => {
  const features = [
    {
      icon: Mic,
      title: "Création de compte vocale",
      description: "Parlez pour créer votre profil. L'IA comprend votre langue et crée votre compte automatiquement.",
    },
    {
      icon: ShoppingBag,
      title: "Publication par la voix",
      description: "Décrivez vos produits à voix haute. Prix, quantité, tout est enregistré automatiquement.",
    },
    {
      icon: MessageSquare,
      title: "Assistant intelligent",
      description: "Posez vos questions en Dioula, Baoulé ou Français. L'IA vous répond dans votre langue.",
    },
    {
      icon: Users,
      title: "Contact direct",
      description: "Les acheteurs vous contactent via WhatsApp ou appel téléphonique directement.",
    },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Comment ça marche ?</h2>
          <p className="text-muted-foreground text-lg">
            Trois étapes simples pour vendre vos produits en ligne
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="relative overflow-hidden border-2 hover:border-primary/50 transition-colors p-6 bg-card">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
              <div className="absolute top-4 right-4 text-5xl font-bold text-muted/10">
                {index + 1}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
