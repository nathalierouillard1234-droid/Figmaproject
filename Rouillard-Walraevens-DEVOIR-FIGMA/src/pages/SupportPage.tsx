import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Mail, Phone, MapPin, Clock, Package, Shield, Truck, HeadphonesIcon } from "lucide-react";
import { toast } from "sonner@2.0.3";

export function SupportPage() {
  const services = [
    {
      icon: Truck,
      title: "Livraison gratuite",
      description: "Profitez de la livraison gratuite sur toutes vos commandes, partout en France",
    },
    {
      icon: Shield,
      title: "Garantie 2 ans",
      description: "Tous nos produits sont garantis 2 ans pièces et main d'œuvre",
    },
    {
      icon: Package,
      title: "Retours gratuits",
      description: "Vous avez 30 jours pour retourner votre produit si vous changez d'avis",
    },
    {
      icon: HeadphonesIcon,
      title: "Support technique",
      description: "Notre équipe technique est disponible pour vous accompagner au quotidien",
    },
  ];

  const faqs = [
    {
      question: "Quels sont les délais de livraison ?",
      answer: "Nous livrons sous 2-3 jours ouvrés en France métropolitaine. Pour les autres destinations, comptez 5-7 jours ouvrés.",
    },
    {
      question: "Comment puis-je suivre ma commande ?",
      answer: "Vous recevrez un email avec un numéro de suivi dès l'expédition de votre commande. Vous pourrez suivre son acheminement en temps réel.",
    },
    {
      question: "Quelle est votre politique de retour ?",
      answer: "Vous disposez de 30 jours pour retourner un produit. Il doit être dans son emballage d'origine et en parfait état. Les frais de retour sont gratuits.",
    },
    {
      question: "Les produits sont-ils garantis ?",
      answer: "Oui, tous nos produits bénéficient d'une garantie constructeur de 2 ans couvrant les défauts de fabrication.",
    },
    {
      question: "Puis-je payer en plusieurs fois ?",
      answer: "Oui, nous proposons le paiement en 3 ou 4 fois sans frais pour toute commande supérieure à 100€.",
    },
    {
      question: "Comment contacter le service client ?",
      answer: "Vous pouvez nous contacter par email à support@soundwave.com, par téléphone au 01 23 45 67 89, ou via le formulaire de contact ci-dessous.",
    },
    {
      question: "Les produits sont-ils compatibles avec tous les appareils ?",
      answer: "Nos produits sont conçus pour être universellement compatibles. Ils fonctionnent avec iOS, Android, Windows, Mac et tous les appareils Bluetooth.",
    },
    {
      question: "Proposez-vous une extension de garantie ?",
      answer: "Oui, vous pouvez souscrire à une extension de garantie de 3 ans supplémentaires lors de votre achat.",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message envoyé ! Nous vous répondrons dans les 24h.");
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <span className="inline-flex items-center rounded-full bg-purple-100 px-4 py-1.5 text-sm text-purple-700">
              Support & Assistance
            </span>
            <h1 className="text-4xl sm:text-5xl tracking-tight">
              Comment pouvons-nous vous aider ?
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Notre équipe est à votre écoute pour répondre à toutes vos questions
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl text-center mb-12">
            Nos services
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
                    <service.icon className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl text-center mb-12">
              Questions fréquentes
            </h2>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-white border rounded-lg px-6">
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl sm:text-4xl text-center mb-12">
              Contactez-nous
            </h2>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Contact Info */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Informations de contact</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-purple-600 mt-1" />
                      <div>
                        <p>Email</p>
                        <p className="text-sm text-muted-foreground">support@soundwave.com</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-purple-600 mt-1" />
                      <div>
                        <p>Téléphone</p>
                        <p className="text-sm text-muted-foreground">01 23 45 67 89</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-purple-600 mt-1" />
                      <div>
                        <p>Adresse</p>
                        <p className="text-sm text-muted-foreground">
                          123 Avenue des Champs-Élysées<br />
                          75008 Paris, France
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-purple-600 mt-1" />
                      <div>
                        <p>Horaires</p>
                        <p className="text-sm text-muted-foreground">
                          Lun - Ven : 9h - 18h<br />
                          Sam : 10h - 17h
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Form */}
              <Card>
                <CardHeader>
                  <CardTitle>Envoyez-nous un message</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nom</Label>
                      <Input id="name" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Sujet</Label>
                      <Input id="subject" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea id="message" rows={5} required />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    >
                      Envoyer
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}