import { ShoppingCart, Eye } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardFooter } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Product } from "../contexts/CartContext";
import { useCart } from "../contexts/CartContext";
import { toast } from "sonner@2.0.3";
import { Link } from "react-router-dom";

interface ProductCardProps extends Product {
  featured?: boolean;
}

export function ProductCard({
  id,
  name,
  description,
  price,
  image,
  category,
  featured = false,
}: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({ id, name, description, price, image, category });
    toast.success(`${name} ajouté au panier`);
  };

  if (featured) {
    return (
      <Card className="overflow-hidden border-2">
        <div className="grid md:grid-cols-2 gap-8 p-8">
          <div className="relative overflow-hidden rounded-2xl bg-slate-50">
            <ImageWithFallback
              src={image}
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center space-y-6">
            <div>
              <Badge className="mb-4 bg-gradient-to-r from-purple-600 to-blue-600">
                Best-seller
              </Badge>
              <h3 className="text-3xl mb-4">{name}</h3>
              <p className="text-muted-foreground">{description}</p>
            </div>
            <div className="text-4xl">{price} €</div>
            <div className="flex gap-3">
              <Button
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Ajouter au panier
              </Button>
              <Link to={`/produit/${id}`}>
                <Button variant="outline">
                  <Eye className="h-4 w-4 mr-2" />
                  Voir détails
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="group overflow-hidden border-2 hover:border-purple-200 transition-all duration-300 hover:shadow-xl">
      <div className="relative overflow-hidden bg-slate-50">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <CardContent className="p-6 space-y-4">
        <div>
          <h3 className="text-xl mb-2">{name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>
        </div>

        <div className="text-2xl">{price} €</div>
      </CardContent>

      <CardFooter className="p-6 pt-0 gap-2">
        <Button
          className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
          onClick={handleAddToCart}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          Ajouter
        </Button>
        <Link to={`/produit/${id}`}>
          <Button variant="outline" size="icon">
            <Eye className="h-5 w-5" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}