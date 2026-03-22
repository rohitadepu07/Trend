import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const banners = [
  "https://i.pinimg.com/1200x/81/2e/26/812e268538e2b2d9f689a4242f9221a4.jpg",
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1600",
  "https://i.pinimg.com/1200x/44/a7/a9/44a7a90cb765d8880e1896c39fa71ab9.jpg",
  "https://i.pinimg.com/736x/df/c5/f8/dfc5f8fc7a44f1b09d28776665192981.jpg",
];

export const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-bg py-8">
      <div className="max-w-[1600px] mx-auto relative h-[250px] md:h-[350px] px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.6 }}
            className="w-full h-full rounded-[2.5rem] shadow-[0_5px_20px_4px_rgba(250,204,21,0.9)] overflow-hidden p-3 bg-bg"
          >
            <img
              src={banners[current]}
              className="w-full h-full object-cover rounded-[2rem]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>

        <button
          onClick={() => setCurrent((prev) => (prev - 1 + banners.length) % banners.length)}
          className="absolute left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-bg tactile-raised hover:tactile-pressed rounded-full flex items-center justify-center text-ink transition-all z-10"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={() => setCurrent((prev) => (prev + 1) % banners.length)}
          className="absolute right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-bg tactile-raised hover:tactile-pressed rounded-full flex items-center justify-center text-ink transition-all z-10"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
};
