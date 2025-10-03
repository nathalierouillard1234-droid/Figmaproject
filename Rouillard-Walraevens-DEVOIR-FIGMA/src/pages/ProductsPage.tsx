import { ProductCard } from "../components/ProductCard";
import { products } from "../lib/products";

export function ProductsPage() {
  return (
    <div className="min-h-screen py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-4">
          <span className="inline-flex items-center rounded-full bg-purple-100 px-4 py-1.5 text-sm text-purple-700">
            Nos Produits
          </span>
          <h1 className="text-4xl sm:text-5xl tracking-tight">
            Découvrez notre collection audio
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Des produits audio de haute qualité pour une expérience sonore exceptionnelle
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </div>
  );
}