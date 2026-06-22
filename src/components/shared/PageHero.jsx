import React from "react";
import { motion } from "framer-motion";

export default function PageHero({ title, subtitle, image }) {
  return (
    <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass-light text-primary text-xs font-semibold tracking-widest uppercase mb-6">
            {subtitle}
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-playfair text-foreground leading-tight">
            {title}
          </h1>
        </motion.div>
      </div>
    </section>
  );
}
