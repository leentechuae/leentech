import React from "react";
import { Check } from "lucide-react";
import SectionReveal from "../shared/SectionReveal";
import { motion } from "framer-motion";

const IMG =
  "https://media.base44.com/images/public/6a0596407a210ecc0a92a916/ccd56ea39_generated_3f19a73f.png";

const reasons = [
  "End-to-end project delivery from concept to handover",
  "In-house design, engineering, and construction teams",
  "Proven track record across commercial and residential sectors",
  "Compliant with UAE building codes and international standards",
  "Transparent pricing with no hidden costs",
  "Dedicated project managers for every engagement",
];

export default function WhyChooseSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <SectionReveal>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden">
                <motion.img
                  src={IMG}
                  alt="Leentec turnkey solutions"
                  className="w-full h-[500px] object-cover"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.6 }}
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-primary/20 rounded-2xl" />
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-2xl blur-xl" />
            </div>
          </SectionReveal>

          {/* Content */}
          <SectionReveal delay={0.2}>
            <span className="text-primary text-xs font-semibold tracking-widest uppercase">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-playfair mt-4 mb-6">
              Your Trusted Partner for Premium Construction
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              With years of experience in the UAE market, Leentec has
              established itself as a leader in delivering high-quality
              engineering and interior solutions that exceed expectations.
            </p>
            <ul className="space-y-4">
              {reasons.map((reason, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={14} className="text-primary" />
                  </div>
                  <span className="text-secondary-foreground text-sm">
                    {reason}
                  </span>
                </motion.li>
              ))}
            </ul>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
