import { motion } from "motion/react";
import { ArrowLeft, SearchX } from "lucide-react";
import { Product } from "../constants";
import { ProductCard } from "./ProductCard";

interface SearchResultsProps {
  query: string;
  products: Product[];
  onBack: () => void;
  onAddToCart: (p: Product) => void;
  onProductClick: (p: Product) => void;
  wishlistItems: Product[];
  onWishlistToggle: (p: Product) => void;
}

export const SearchResults = ({
  query, products, onBack, onAddToCart, onProductClick, wishlistItems, onWishlistToggle
}: SearchResultsProps) => {
  const q = query.toLowerCase();
  const results = products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q)
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-[1600px] mx-auto px-4 md:px-6 py-8 mt-28"
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="w-10 h-10 bg-bg tactile-raised hover:tactile-pressed rounded-full flex items-center justify-center transition-all"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <p className="text-ink/50 text-xs font-bold uppercase tracking-widest">
            {results.length} result{results.length !== 1 ? 's' : ''} for
          </p>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-ink">
            "{query}"
          </h1>
        </div>
      </div>

      {/* Results Grid */}
      {results.length > 0 ? (
        <section className="bg-bg p-6 rounded-[3rem] tactile-raised overflow-hidden">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {results.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onClick={onProductClick}
                isWishlisted={wishlistItems.some(item => item.id === product.id)}
                onWishlistToggle={onWishlistToggle}
              />
            ))}
          </div>
        </section>
      ) : (
        <section className="bg-bg p-12 rounded-[3rem] tactile-raised text-center space-y-6">
          <SearchX size={64} className="mx-auto text-ink/20" />
          <div className="space-y-2">
            <p className="text-xl font-black uppercase tracking-tight text-ink/40">
              No results found
            </p>
            <p className="text-sm text-ink/30">
              We couldn't find any products matching "{query}". Try a different search term.
            </p>
          </div>
          <button
            onClick={onBack}
            className="bg-bg text-primary px-8 py-3 rounded-xl font-black uppercase tracking-widest text-xs tactile-raised active:tactile-pressed transition-all"
          >
            Back to Home
          </button>
        </section>
      )}
    </motion.div>
  );
};
