import { motion } from "motion/react";

const categories = [
  { name: "Top Picks", img: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=128" },
  { name: "T-Shirts", img: "https://i.pinimg.com/1200x/55/3b/67/553b6713daaf04fb6f119557397b89ba.jpg" },
  { name: "Shirts", img: "https://i.pinimg.com/1200x/81/3f/f2/813ff24633b3accaa76470e429efc464.jpg" },
  { name: "Hoodies", img: "https://i.pinimg.com/1200x/46/11/67/4611672a4ac6eb39db8bd3245bd0ffc5.jpg" },
  { name: "Jackets", img: "https://i.pinimg.com/736x/67/65/26/6765263ac22be29522c6324984f9285e.jpg" },
  { name: "Pants", img: "https://i.pinimg.com/1200x/9b/35/13/9b3513c3c151ab66e66e10a2c4237ce3.jpg" },
  { name: "Sweaters", img: "https://i.pinimg.com/1200x/04/0b/8e/040b8ea7f4bad7961f4a7d06833784dd.jpg" },
  { name: "Shorts", img: "https://i.pinimg.com/1200x/ce/fc/d5/cefcd5db732655d2d178fa260dde7d71.jpg" },
  { name: "Accessories", img: "https://i.pinimg.com/736x/ba/5a/8f/ba5a8f4f9b81d17bae65239197f60d4e.jpg" },
  { name: "Footwear", img: "https://i.pinimg.com/736x/df/4d/e1/df4de18b1fabb96233d924fee7188606.jpg" },
];

export const CategoryBar = ({ onSelectCategory, activeCategory }: { onSelectCategory: (cat: string) => void, activeCategory: string }) => {
  return (
    <div className="bg-bg shadow-sm border-b border-gray-200 mt-16 overflow-x-auto">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-6 px-4 min-w-[800px]">
        {categories.map((cat) => (
          <div
            key={cat.name}
            onClick={() => onSelectCategory(cat.name)}
            className="flex flex-col items-center gap-3 cursor-pointer group relative"
          >
            {activeCategory === cat.name && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-24 bg-yellow-400/30 blur-2xl rounded-full -z-10 animate-pulse" />
            )}
            <div className={`w-20 h-20 rounded-2xl p-2 bg-bg transition-all duration-300 relative ${activeCategory === cat.name ? 'tactile-pressed ring-2 ring-yellow-400 scale-110' : 'tactile-raised group-hover:tactile-pressed'}`}>
              <div className="w-full h-full rounded-xl overflow-hidden">
                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover opacity-100" />
              </div>
            </div>
            <span className={`text-[10px] font-black transition-colors uppercase tracking-widest ${activeCategory === cat.name ? 'text-yellow-600' : 'text-ink/60 group-hover:text-ink'}`}>{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
