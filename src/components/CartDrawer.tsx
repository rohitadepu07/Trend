import { motion, AnimatePresence } from "motion/react";
import { X, Trash2, ShoppingBag } from "lucide-react";
import { Product } from "../constants";
import { TactileButton } from "./Button";

interface CartItem extends Product {
  quantity: number;
}

export const CartDrawer = ({ 
  isOpen, 
  onClose, 
  items, 
  onRemove, 
  onUpdateQuantity,
  onCheckout
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  items: CartItem[],
  onRemove: (id: string) => void,
  onUpdateQuantity: (id: string, q: number) => void,
  onCheckout: () => void
}) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/20 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-bg z-[70] p-8 flex flex-col"
          >
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-black tracking-tighter uppercase">Your Cart</h2>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="w-12 h-12 rounded-xl tactile-raised flex items-center justify-center"
              >
                <X size={24} />
              </motion.button>
            </div>

            <div className="flex-1 overflow-y-auto pr-4 -mr-4 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-ink/40 gap-4">
                  <ShoppingBag size={64} strokeWidth={1} />
                  <p className="font-medium">Your cart is empty</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="p-4 rounded-3xl tactile-raised flex gap-4">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden bg-ink/5">
                      <img src={item.imageURL} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="font-bold leading-tight">{item.name}</h3>
                        <p className="text-sm text-ink/60">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 p-1 rounded-xl tactile-pressed-sm bg-bg/50">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="w-6 h-6 flex items-center justify-center font-bold"
                          >-</button>
                          <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center font-bold"
                          >+</button>
                        </div>
                        <button 
                          onClick={() => onRemove(item.id)}
                          className="text-ink/40 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-8 pt-8 border-t border-ink/5">
              <div className="flex justify-between items-end mb-8">
                <p className="text-ink/40 font-bold uppercase tracking-widest text-xs">Total Amount</p>
                <p className="text-3xl font-black tracking-tighter">${total.toFixed(2)}</p>
              </div>
              <TactileButton 
                size="lg" 
                className="w-full bg-ink text-bg" 
                disabled={items.length === 0}
                onClick={onCheckout}
              >
                Checkout Now
              </TactileButton>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
