import { motion, AnimatePresence } from "motion/react";

export const Loader = ({ onComplete }: { onComplete: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-bg"
    >
      <div className="flex flex-col items-center gap-8">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-24 h-24 rounded-3xl tactile-raised flex items-center justify-center"
        >
          <span className="text-4xl font-black tracking-tighter">T+</span>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="overflow-hidden"
        >
          <h1 className="text-2xl font-bold tracking-[0.2em] uppercase">Trend+</h1>
        </motion.div>

        <motion.div
          className="w-48 h-1 bg-ink/5 rounded-full overflow-hidden mt-4"
        >
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 2, ease: "easeInOut" }}
            onAnimationComplete={onComplete}
            className="h-full bg-ink"
          />
        </motion.div>
      </div>
    </motion.div>
  );
};
