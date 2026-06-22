import React from "react";
import { Shield, Lightbulb, Users, Award } from "lucide-react";
import SectionReveal from "../shared/SectionReveal";
import GlassCard from "../shared/GlassCard";

const values = [
  {
    icon: Shield,
    title: "Uncompromising Quality",
    description:
      "Every project is executed with meticulous attention to detail and adherence to the highest international standards.",
  },
  {
    icon: Lightbulb,
    title: "Innovation-Driven",
    description:
      "We leverage cutting-edge technologies and creative methodologies to deliver solutions ahead of industry standards.",
  },
  {
    icon: Users,
    title: "Client-Centric",
    description:
      "Our collaborative approach ensures every solution is tailored precisely to our clients' vision and objectives.",
  },
  {
    icon: Award,
    title: "Excellence in Execution",
    description:
      "From concept to completion, we maintain an unwavering commitment to delivering exceptional results on time.",
  },
];

export default function ValuesSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-primary text-xs font-semibold tracking-widest uppercase">
              Our Values
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-playfair mt-4 mb-6">
              Built on Strong Foundations
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our core values define who we are and guide every decision we make
              in delivering world-class engineering solutions.
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, i) => (
            <GlassCard key={value.title} delay={i * 0.1}>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <value.icon size={22} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {value.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
