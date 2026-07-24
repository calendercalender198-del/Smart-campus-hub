import React from "react";
import { motion } from "framer-motion";

export default function GlassCard({
  children,
  className = "",
  hoverEffect = true,
  gradientBorder = false,
  onClick,
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      onClick={onClick}
      className={`
        glass-card rounded-3xl p-5 sm:p-6 relative overflow-hidden
        ${hoverEffect ? "glass-card-hover cursor-pointer" : ""}
        ${gradientBorder ? "border-transparent bg-clip-padding before:absolute before:inset-0 before:-z-10 before:p-[1px] before:bg-gradient-to-r before:from-blue-500/40 before:via-purple-500/40 before:to-indigo-500/40 before:rounded-3xl" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
}
