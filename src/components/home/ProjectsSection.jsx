import React from "react";
import { motion } from "framer-motion";
import SectionReveal from "../shared/SectionReveal";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Luxury Residential Tower",
    category: "Interior Design",
    image:
      "https://media.base44.com/images/public/6a0596407a210ecc0a92a916/d6aa61db1_generated_35e26bc2.png",
  },
  {
    title: "Five-Star Hotel Lobby",
    category: "Turnkey Solutions",
    image:
      "https://media.base44.com/images/public/6a0596407a210ecc0a92a916/2824c1de9_generated_492e6ab6.png",
  },
  {
    title: "Premium Retail Space",
    category: "Fitout Services",
    image:
      "https://media.base44.com/images/public/6a0596407a210ecc0a92a916/971aba2f6_generated_9bdc6741.png",
  },
];

export default function ProjectsSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-primary text-xs font-semibold tracking-widest uppercase">
              Our Work
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-playfair mt-4 mb-6">
              Featured Projects
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A glimpse into our portfolio of premium projects delivered across
              the UAE.
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              <div className="aspect-[4/5]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-primary text-xs font-semibold tracking-wider uppercase">
                  {project.category}
                </span>
                <div className="flex items-end justify-between mt-2">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <div className="w-10 h-10 rounded-full glass-light flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <ArrowUpRight size={18} className="text-primary" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
