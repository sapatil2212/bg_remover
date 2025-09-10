"use client";
import { motion } from "framer-motion";

export function Shimmer({ className = "h-12 w-48" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-md glass ${className}`}>
      <motion.div
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
        animate={{ x: ["-100%", "100%"] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
      />
    </div>
  );
}


