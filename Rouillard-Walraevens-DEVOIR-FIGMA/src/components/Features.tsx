import { Headphones, Radio, Shield, Truck } from "lucide-react";

const features = [
  {
    icon: Headphones,
    title: "Qualité Sonore Premium",
    description:
      "Technologie audio avancée pour une reproduction fidèle et des basses profondes.",
  },
  {
    icon: Shield,
    title: "Garantie 3 ans",
    description:
      "Tous nos produits sont garantis 3 ans pour votre tranquillité d'esprit.",
  },
  {
    icon: Truck,
    title: "Livraison Gratuite",
    description:
      "Profitez de la livraison gratuite sur toutes vos commandes en France.",
  },
  {
    icon: Radio,
    title: "Support Technique",
    description:
      "Une équipe d'experts disponible 7j/7 pour répondre à toutes vos questions.",
  },
];

export function Features() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl bg-white hover:shadow-lg transition-shadow"
              >
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
