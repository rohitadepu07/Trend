import { motion, AnimatePresence } from "motion/react";
import { Product } from "../constants";
import { X, Star, Heart, Share2, ChevronRight, ShieldCheck, RotateCcw, Truck } from "lucide-react";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
  isWishlisted?: boolean;
  onWishlistToggle?: (p: Product) => void;
}

export const ProductModal = ({ product, onClose, onAddToCart, isWishlisted, onWishlistToggle }: ProductModalProps) => {
  if (!product) return null;

  const originalPrice = product.price * 1.5;
  const discount = 33;

  const avgRating = product.reviews.length > 0
    ? (product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length).toFixed(1)
    : "4.2";

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative w-full max-w-4xl max-h-[95vh] sm:max-h-[90vh] bg-bg rounded-t-[2.5rem] sm:rounded-[2.5rem] overflow-hidden tactile-raised flex flex-col sm:flex-row"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-6 top-6 z-20 w-10 h-10 bg-bg tactile-raised rounded-full flex items-center justify-center text-ink hover:text-primary transition-colors"
            >
              <X size={20} />
            </button>

            {/* Image Section */}
            <div className="w-full sm:w-1/2 h-[40vh] sm:h-auto relative bg-bg p-4 flex items-center justify-center">
              <div className="w-full h-full rounded-[2rem] overflow-hidden tactile-pressed p-2">
                <img
                  src={product.imageURL}
                  alt={product.name}
                  className="w-full h-full object-cover rounded-[1.5rem]"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Actions */}
              <div className="absolute right-8 top-12 flex flex-col gap-4">
                <button
                  onClick={() => onWishlistToggle?.(product)}
                  className={`w-10 h-10 bg-bg tactile-raised rounded-full flex items-center justify-center transition-colors ${isWishlisted ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                >
                  <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
                </button>
                <button className="w-10 h-10 bg-bg tactile-raised rounded-full flex items-center justify-center text-gray-400 hover:text-primary transition-colors">
                  <Share2 size={20} />
                </button>
              </div>

              {/* Rating Badge */}
              <div className="absolute left-8 bottom-8 bg-bg/80 backdrop-blur-md px-3 py-1.5 rounded-lg tactile-raised flex items-center gap-1.5">
                <div className="flex items-center gap-0.5 text-green-600 font-bold text-sm">
                  <span>{avgRating}</span>
                  <Star size={14} fill="currentColor" />
                </div>
                <div className="w-px h-3 bg-ink/20" />
                <span className="text-ink/60 text-xs font-bold">{product.reviews.length > 0 ? product.reviews.length : '1.4k+'}</span>
              </div>
            </div>

            {/* Details Section */}
            <div className="w-full sm:w-1/2 overflow-y-auto p-6 sm:p-10 space-y-8 custom-scrollbar">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-primary font-black uppercase tracking-widest text-xs">Trend+ Exclusive</span>
                  <div className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-black rounded uppercase">Hot Deal</div>
                </div>
                <h1 className="text-2xl font-black text-ink leading-tight uppercase italic">{product.name}</h1>
                <p className="text-ink/60 text-sm font-medium leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Pricing */}
              <div className="space-y-1">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-black text-ink tracking-tighter">₹{product.price * 80}</span>
                  <span className="text-lg text-ink/40 line-through font-bold">₹{Math.round(product.price * 1.5 * 80)}</span>
                  <span className="text-green-600 font-black text-sm">{discount}% OFF</span>
                </div>
                <p className="text-[10px] text-ink/40 font-bold uppercase tracking-wider">Inclusive of all taxes</p>
              </div>

              {/* Size Selection */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase tracking-widest text-ink/40">Select Size</h3>
                  <button className="text-primary text-[10px] font-black uppercase tracking-widest border-b-2 border-primary/20">Size Chart</button>
                </div>
                <div className="flex gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-black transition-all tactile-raised active:tactile-pressed ${size === 'L' ? 'bg-primary text-white' : 'bg-bg text-ink'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-ink/40">Select Color</h3>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      className="px-4 py-2 rounded-xl bg-bg text-ink text-xs font-black uppercase tracking-tighter tactile-raised active:tactile-pressed"
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Delivery Details */}
              <div className="bg-bg p-4 rounded-3xl tactile-pressed space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-bg tactile-raised rounded-lg flex items-center justify-center text-primary">
                      <Truck size={16} />
                    </div>
                    <div>
                      <p className="font-black text-ink uppercase tracking-tighter">Delivery by 27 Mar, Fri</p>
                      <p className="text-ink/40 font-bold">Free Delivery</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-ink/20" />
                </div>
              </div>

              {/* Reviews Section */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase tracking-widest text-ink/40">Customer Reviews</h3>
                  <button className="text-primary text-[10px] font-black uppercase tracking-widest">Write Review</button>
                </div>
                <div className="space-y-4">
                  {product.reviews.length > 0 ? product.reviews.map(review => (
                    <div key={review.id} className="bg-bg p-4 rounded-2xl tactile-raised space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase tracking-tighter text-ink">{review.userName}</span>
                        <div className="flex items-center gap-0.5 text-green-600">
                          <span className="text-[10px] font-black">{review.rating}</span>
                          <Star size={10} fill="currentColor" />
                        </div>
                      </div>
                      <p className="text-[11px] text-ink/60 leading-relaxed font-medium">{review.comment}</p>
                      <span className="text-[9px] text-ink/30 font-bold uppercase">{review.date}</span>
                    </div>
                  )) : (
                    <p className="text-[11px] text-ink/40 font-medium italic">No reviews yet. Be the first to review!</p>
                  )}
                </div>
              </div>

              {/* Highlights */}
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="w-10 h-10 bg-bg tactile-raised rounded-full flex items-center justify-center text-ink/60">
                    <RotateCcw size={18} />
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-tighter leading-tight">10-Day<br />Return</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="w-10 h-10 bg-bg tactile-raised rounded-full flex items-center justify-center text-ink/60">
                    <Truck size={18} />
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-tighter leading-tight">Cash on<br />Delivery</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="w-10 h-10 bg-bg tactile-raised rounded-full flex items-center justify-center text-ink/60">
                    <ShieldCheck size={18} />
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-tighter leading-tight">Trend+<br />Assured</span>
                </div>
              </div>

              {/* Sticky Bottom Actions */}
              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => onAddToCart(product)}
                  disabled={product.stock === 0}
                  className={`flex-1 py-4 rounded-2xl font-black uppercase tracking-widest text-sm tactile-raised active:tactile-pressed transition-all ${product.stock === 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-bg text-primary'}`}
                >
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
                <button
                  disabled={product.stock === 0}
                  className={`flex-1 py-4 rounded-2xl font-black uppercase tracking-widest text-sm tactile-raised active:tactile-pressed transition-all shadow-lg ${product.stock === 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-primary text-white shadow-primary/20'}`}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
