import React from "react";
import { motion } from "motion/react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "raised" | "pressed";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
}

export const TactileButton = ({ 
  variant = "raised", 
  size = "md", 
  children, 
  className = "", 
  ...props 
}: ButtonProps) => {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg font-semibold",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      className={`
        rounded-2xl transition-all duration-200 flex items-center justify-center gap-2
        ${variant === "raised" ? "tactile-raised hover:tactile-pressed" : "tactile-pressed"}
        ${sizeClasses[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.button>
  );
};
