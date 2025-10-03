import { ProductCard } from "./ProductCard";
import { products } from "../lib/products";

export function ProductsSection() {
  return (
    <section id="produits" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured Product */}
        <div className="mb-20">
          <div className="text-center mb-12 space-y-4">
            <span className="inline-flex items-center rounded-full bg-purple-100 px-4 py-1.5 text-sm text-purple-700">
              Produit Phare
            </span>
            <h2 className="text-4xl sm:text-5xl tracking-tight">
              SoundPro Elite
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Notre casque audio premium avec réduction de bruit active
            </p>
          </div>

          <ProductCard {...products[0]} featured />
        </div>

        {/* Other Products */}
        <div className="text-center mb-12 space-y-4">
          <h3 className="text-3xl sm:text-4xl tracking-tight">
            Complétez votre expérience
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez nos autres produits audio de haute qualité
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {products.slice(1).map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}