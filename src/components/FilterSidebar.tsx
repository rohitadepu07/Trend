import React, { useState } from "react";
import { ChevronDown, ChevronUp, X, Filter } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FilterSidebarProps {
  onFilterChange: (filters: any) => void;
  isOpen?: boolean;
  onClose?: () => void;
  isMobile?: boolean;
}

export const FilterSidebar = ({ onFilterChange, isOpen, onClose, isMobile }: FilterSidebarProps) => {
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);

  const sizes = ['S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '36'];
  const colors = ['White', 'Black', 'Navy', 'Grey', 'Beige', 'Blue', 'Pink', 'Olive', 'Light Blue', 'Khaki', 'Burgundy'];

  const toggleSize = (size: string) => {
    const next = selectedSizes.includes(size) 
      ? selectedSizes.filter(s => s !== size) 
      : [...selectedSizes, size];
    setSelectedSizes(next);
    onFilterChange({ priceRange, sizes: next, colors: selectedColors });
  };

  const toggleColor = (color: string) => {
    const next = selectedColors.includes(color) 
      ? selectedColors.filter(c => c !== color) 
      : [...selectedColors, color];
    setSelectedColors(next);
    onFilterChange({ priceRange: priceRange, sizes: selectedSizes, colors: next });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    setPriceRange([0, val]);
    onFilterChange({ priceRange: [0, val], sizes: selectedSizes, colors: selectedColors });
  };

  const content = (
    <div className={`${isMobile ? 'p-6' : 'bg-bg p-6 rounded-3xl tactile-raised'} space-y-8`}>
      <div className="flex items-center justify-between border-b border-ink/10 pb-4">
        <h2 className="text-lg font-black uppercase tracking-tight flex items-center gap-2">
          <Filter size={18} className="text-primary" /> Filters
        </h2>
        {isMobile && (
          <button onClick={onClose} className="w-8 h-8 bg-bg tactile-raised rounded-full flex items-center justify-center text-ink">
            <X size={16} />
          </button>
        )}
      </div>

      {/* Price Filter */}
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-ink/40">Price Range</h3>
        <input 
          type="range" 
          min="0" 
          max="10000" 
          step="500"
          value={priceRange[1]}
          onChange={handlePriceChange}
          className="w-full h-1.5 bg-ink/10 rounded-lg appearance-none cursor-pointer accent-primary"
        />
        <div className="flex justify-between text-[10px] font-bold text-ink/60">
          <span>₹0</span>
          <span>₹{priceRange[1]}</span>
        </div>
      </div>

      {/* Size Filter */}
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-ink/40">Size</h3>
        <div className="grid grid-cols-3 gap-2">
          {sizes.map(size => (
            <button 
              key={size}
              onClick={() => toggleSize(size)}
              className={`py-2 rounded-lg text-[10px] font-black transition-all ${selectedSizes.includes(size) ? 'bg-primary text-white tactile-pressed' : 'bg-bg text-ink tactile-raised'}`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color Filter */}
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-ink/40">Color</h3>
        <div className="flex flex-wrap gap-2">
          {colors.map(color => (
            <button 
              key={color}
              onClick={() => toggleColor(color)}
              className={`px-3 py-1.5 rounded-full text-[9px] font-black transition-all ${selectedColors.includes(color) ? 'bg-primary text-white tactile-pressed' : 'bg-bg text-ink tactile-raised'}`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      {isMobile && (
        <button 
          onClick={onClose}
          className="w-full bg-primary text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm tactile-raised active:tactile-pressed transition-all"
        >
          Show Results
        </button>
      )}
    </div>
  );

  if (isMobile) {
    return (
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[150] lg:hidden">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute left-0 top-0 bottom-0 w-[85%] max-w-sm bg-bg overflow-y-auto"
            >
              {content}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <div className="w-64 hidden lg:block space-y-6 sticky top-24 h-fit">
      {content}
    </div>
  );
};
