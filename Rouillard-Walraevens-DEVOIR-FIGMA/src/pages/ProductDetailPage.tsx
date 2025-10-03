import { useParams, useNavigate } from "react-router-dom";
import { products, productDetails } from "../lib/products";
import { Button } from "../components/ui/button";
import { ShoppingCart, ArrowLeft, Check } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useCart } from "../contexts/CartContext";
import { toast } from "sonner@2.0.3";
import { Badge } from "../components/ui/badge";

export function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === id);
  const details = productDetails[id as keyof typeof productDetails];

  if (!product || !details) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Produit non trouvé</h2>
          <Button onClick={() => navigate("/produits")}>
            Retour aux produits
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} ajouté au panier`);
  };

  return (
    <div className="min-h-screen py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          className="mb-8"
          onClick={() => navigate("/produits")}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Retour aux produits
        </Button>

        {/* Product Block */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div className="relative rounded-2xl overflow-hidden bg-slate-50">
            <Badge className="absolute top-6 left-6 z-10 bg-gradient-to-r from-purple-600 to-blue-600">
              Disponible
            </Badge>
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center space-y-8">
            <div>
              <h1 className="text-4xl sm:text-5xl mb-4">{product.name}</h1>
              <p className="text-lg text-muted-foreground">{product.description}</p>
            </div>

            <div className="text-5xl">{product.price} €</div>

            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Ajouter au panier
            </Button>

            <div className="border-t pt-8 space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Check className="h-5 w-5 text-green-600" />
                <span>Livraison gratuite</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Check className="h-5 w-5 text-green-600" />
                <span>Garantie 2 ans</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Check className="h-5 w-5 text-green-600" />
                <span>Retours sous 30 jours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Description Block with Slogan */}
        <div className="bg-slate-50 rounded-2xl overflow-hidden mb-20">
          <div className="grid lg:grid-cols-2 gap-12 p-12">
            <div className="flex items-center justify-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl text-center">
                {details.slogan}
              </h2>
            </div>
            <div className="relative rounded-xl overflow-hidden">
              <ImageWithFallback
                src={details.ambientImage}
                alt="Ambiance"
                className="w-full h-full object-cover min-h-[300px]"
              />
            </div>
          </div>
        </div>

        {/* Features in Columns */}
        <div>
          <h2 className="text-3xl sm:text-4xl text-center mb-12">
            Caractéristiques principales
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {details.features.map((feature, index) => (
              <div
                key={index}
                className="bg-white border-2 border-slate-200 rounded-xl p-8 text-center space-y-4 hover:border-purple-300 transition-colors"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
                  <Check className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}