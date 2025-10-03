import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Award, Users, Headphones, TrendingUp } from "lucide-react";

export function AboutPage() {
  const strengths = [
    {
      icon: Award,
      title: "Qualité Premium",
      description: "Des produits audio haut de gamme certifiés par les professionnels du son",
    },
    {
      icon: Users,
      title: "Service Client",
      description: "Une équipe dédiée disponible 7j/7 pour vous accompagner",
    },
    {
      icon: Headphones,
      title: "Innovation",
      description: "Technologies de pointe pour une expérience audio exceptionnelle",
    },
    {
      icon: TrendingUp,
      title: "Croissance Durable",
      description: "Engagement environnemental et production responsable",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <span className="inline-flex items-center rounded-full bg-purple-100 px-4 py-1.5 text-sm text-purple-700">
              Notre Histoire
            </span>
            <h1 className="text-4xl sm:text-5xl tracking-tight">
              À propos de SoundWave
            </h1>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758336716950-370f54b7a43f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdWRpbyUyMHN0dWRpbyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTk0NDQzMjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Studio SoundWave"
                className="w-full h-full object-cover min-h-[400px]"
              />
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl">
                La passion du son depuis 2015
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  SoundWave est née de la passion de trois ingénieurs du son qui rêvaient de créer des produits audio accessibles à tous, sans compromis sur la qualité.
                </p>
                <p>
                  Notre mission est simple : offrir une expérience d'écoute exceptionnelle à tous les mélomanes, qu'ils soient audiophiles confirmés ou simples amateurs de musique.
                </p>
                <p>
                  Depuis nos débuts, nous avons vendu plus de 500 000 produits dans le monde entier et reçu de nombreux prix pour l'innovation et la qualité de nos produits.
                </p>
                <p>
                  Aujourd'hui, SoundWave est une marque reconnue internationalement, portée par des valeurs d'excellence, d'innovation et de respect de l'environnement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Strengths */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl">
              Nos points forts
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ce qui fait la différence SoundWave
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {strengths.map((strength, index) => (
              <div
                key={index}
                className="text-center space-y-4 p-6 rounded-xl border-2 border-transparent hover:border-purple-200 transition-all"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
                  <strength.icon className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl">{strength.title}</h3>
                <p className="text-muted-foreground">{strength.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl mb-2">10+</div>
              <div className="text-purple-100">Années d'expérience</div>
            </div>
            <div>
              <div className="text-5xl mb-2">500k+</div>
              <div className="text-purple-100">Clients satisfaits</div>
            </div>
            <div>
              <div className="text-5xl mb-2">50+</div>
              <div className="text-purple-100">Pays</div>
            </div>
            <div>
              <div className="text-5xl mb-2">15</div>
              <div className="text-purple-100">Prix remportés</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl">
              Nos valeurs
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                <strong className="text-foreground">Innovation :</strong> Nous investissons continuellement dans la recherche et le développement pour proposer les technologies audio les plus avancées.
              </p>
              <p>
                <strong className="text-foreground">Qualité :</strong> Chaque produit est testé rigoureusement pour garantir une qualité sonore exceptionnelle et une durabilité optimale.
              </p>
              <p>
                <strong className="text-foreground">Accessibilité :</strong> Notre objectif est de rendre l'audio haute qualité accessible au plus grand nombre, avec des prix justes.
              </p>
              <p>
                <strong className="text-foreground">Durabilité :</strong> Nous nous engageons à réduire notre empreinte environnementale avec des matériaux recyclés et une production responsable.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}