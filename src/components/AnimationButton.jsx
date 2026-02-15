import { Download } from "lucide-react";
import { motion } from "framer-motion";

export const AnimatedBorderButton = ({ children }) => {
  return (
    <motion.button
      className="relative bg-transparent border border-[var(--color-border)] text-foreground overflow-hidden rounded-full px-8 py-4 text-lg font-medium group"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {/* Animated gradient border background */}
      <motion.div
        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100"
        style={{
          background: "linear-gradient(135deg, rgba(201, 167, 235, 0.12) 0%, rgba(232, 213, 242, 0.05) 100%)",
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Animated border glow */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          border: "1px solid transparent",
          background: "linear-gradient(var(--color-card), var(--color-card)) padding-box, var(--gradient-primary) border-box",
        }}
      />

      {/* Glow effect on hover */}
      <motion.div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          boxShadow: "0 0 30px rgba(201, 167, 235, 0)",
        }}
        animate={{
          boxShadow: "0 0 30px rgba(201, 167, 235, 0.25), 0 0 60px rgba(201, 167, 235, 0.15)",
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
};

export default AnimatedBorderButton;