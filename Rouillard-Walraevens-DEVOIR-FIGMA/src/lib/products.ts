import { Product } from "../contexts/CartContext";

export const products: Product[] = [
  {
    id: "1",
    name: "SoundPro Elite",
    price: 299,
    image: "https://images.unsplash.com/photo-1737885197886-9e34a03ad226?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwaGVhZHBob25lc3xlbnwxfHx8fDE3NTk0NDQzMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Casque audio haut de gamme avec réduction de bruit active et son haute fidélité. Conçu pour une expérience d'écoute immersive exceptionnelle.",
    category: "headphones",
  },
  {
    id: "2",
    name: "AirBuds Pro",
    price: 149,
    image: "https://images.unsplash.com/photo-1627989580309-bfaf3e58af6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGVhcmJ1ZHN8ZW58MXx8fHwxNzU5Mzk1OTkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Écouteurs sans fil ultra-légers avec autonomie longue durée et qualité sonore cristalline.",
    category: "earbuds",
  },
  {
    id: "3",
    name: "BassMax Speaker",
    price: 199,
    image: "https://images.unsplash.com/photo-1635611958361-40faf5292663?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGVha2VyJTIwYXVkaW98ZW58MXx8fHwxNzU5NDA3Nzg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Enceinte Bluetooth portable avec basses profondes et son 360° pour une ambiance musicale partout.",
    category: "speaker",
  },
];

export const productDetails = {
  "1": {
    slogan: "L'excellence audio à portée d'oreille",
    ambientImage: "https://images.unsplash.com/photo-1658874379930-13ab23191da6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBoZWFkcGhvbmVzJTIwbXVzaWN8ZW58MXx8fHwxNzU5NDQ0MzI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: [
      {
        title: "Réduction de bruit active",
        description: "Technologie ANC de pointe pour bloquer jusqu'à 95% des bruits environnants",
      },
      {
        title: "Autonomie 40h",
        description: "Batterie longue durée pour une semaine d'utilisation intensive",
      },
      {
        title: "Audio Hi-Res",
        description: "Drivers de 40mm pour une qualité sonore studio professionnelle",
      },
    ],
  },
  "2": {
    slogan: "Liberté sans fil, son sans compromis",
    ambientImage: "https://images.unsplash.com/photo-1658874379930-13ab23191da6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBoZWFkcGhvbmVzJTIwbXVzaWN8ZW58MXx8fHwxNzU5NDQ0MzI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: [
      {
        title: "Ajustement parfait",
        description: "Design ergonomique avec 3 tailles d'embouts pour un confort optimal",
      },
      {
        title: "Résistance IPX5",
        description: "Protection contre l'eau et la sueur pour vos activités sportives",
      },
      {
        title: "Bluetooth 5.2",
        description: "Connexion stable et ultra-rapide jusqu'à 15 mètres",
      },
    ],
  },
  "3": {
    slogan: "Le son qui vous accompagne partout",
    ambientImage: "https://images.unsplash.com/photo-1658874379930-13ab23191da6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBoZWFkcGhvbmVzJTIwbXVzaWN8ZW58MXx8fHwxNzU5NDQ0MzI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    features: [
      {
        title: "Son 360°",
        description: "Technologie omnidirectionnelle pour une diffusion homogène",
      },
      {
        title: "Basses puissantes",
        description: "Subwoofer intégré pour des graves profonds et percutants",
      },
      {
        title: "Batterie 20h",
        description: "Autonomie exceptionnelle pour vos soirées et événements",
      },
    ],
  },
};

export const testimonials = [
  {
    id: "1",
    name: "Marie Dubois",
    role: "Audiophile",
    comment: "Le meilleur casque que j'ai jamais possédé. La qualité sonore est exceptionnelle et le confort incomparable.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1753161023962-665967602405?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGN1c3RvbWVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU5NDM4NjU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "2",
    name: "Thomas Martin",
    role: "Producteur musical",
    comment: "J'utilise ces casques tous les jours en studio. La précision du son est incroyable, je recommande vivement.",
    rating: 5,
  },
  {
    id: "3",
    name: "Sophie Laurent",
    role: "Voyageuse fréquente",
    comment: "La réduction de bruit est magique dans les transports. Je ne pars plus en voyage sans mes écouteurs.",
    rating: 5,
  },
];