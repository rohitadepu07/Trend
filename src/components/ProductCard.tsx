import { motion } from "motion/react";
import { Product } from "../constants";
import { Star, Heart } from "lucide-react";

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onClick?: (p: Product) => void;
  isWishlisted?: boolean;
  onWishlistToggle?: (p: Product) => void;
  key?: string | number;
}

export const ProductCard = ({ product, onAddToCart, onClick, isWishlisted, onWishlistToggle }: ProductCardProps) => {
  const originalPrice = product.price * 1.5;
  const discount = 33;

  const avgRating = product.reviews.length > 0 
    ? (product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length).toFixed(1)
    : "4.2"; // Fallback

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      onClick={() => onClick?.(product)}
      className="bg-bg p-3 relative group cursor-pointer transition-all duration-300 m-1 rounded-2xl tactile-raised hover:tactile-pressed"
    >
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onWishlistToggle?.(product);
        }}
        className={`absolute right-4 top-4 transition-colors z-10 ${isWishlisted ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
      >
        <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
      </button>

      <div className="relative aspect-[3/4] mb-3 overflow-hidden rounded-xl tactile-pressed p-1.5">
        <img 
          src={product.imageURL} 
          alt={product.name}
          className={`w-full h-full object-cover rounded-lg transition-transform duration-500 group-hover:scale-105 ${product.stock === 0 ? 'grayscale' : ''}`}
          referrerPolicy="no-referrer"
        />
        {product.stock === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-lg">
            <span className="bg-red-500 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full">Out of Stock</span>
          </div>
        )}
      </div>
      
      <div className="space-y-1.5">
        <h3 className="font-bold text-xs text-ink truncate group-hover:text-primary">{product.name}</h3>
        
        {/* Description on Hover */}
        <div className="overflow-hidden max-h-0 opacity-0 group-hover:max-h-16 group-hover:opacity-100 transition-all duration-300">
          <p className="text-[10px] text-gray-500 leading-tight line-clamp-3">
            {product.description}
          </p>
        </div>
        
        <div className="flex items-center gap-1.5">
          <div className="bg-green-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-sm flex items-center gap-0.5">
            <span>{avgRating}</span>
            <Star size={7} fill="white" />
          </div>
          <span className="text-gray-500 text-[10px] font-medium">({product.reviews.length > 0 ? product.reviews.length : '1.2k'})</span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-black text-sm text-ink">₹{product.price * 80}</span>
          <span className="text-gray-500 text-[10px] line-through font-medium">₹{Math.round(originalPrice * 80)}</span>
          <span className="text-green-600 text-[10px] font-bold">{discount}% off</span>
        </div>

        <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="w-full bg-bg text-primary py-2 rounded-lg text-[10px] font-bold uppercase tactile-raised active:tactile-pressed transition-all"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
};
