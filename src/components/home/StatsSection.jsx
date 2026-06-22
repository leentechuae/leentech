import React from "react";
import AnimatedCounter from "../shared/AnimatedCounter";
import SectionReveal from "../shared/SectionReveal";

const stats = [
  { target: 250, suffix: "+", label: "Projects Completed" },
  { target: 15, suffix: "+", label: "Years Experience" },
  { target: 120, suffix: "+", label: "Team Members" },
  { target: 98, suffix: "%", label: "Client Satisfaction" },
];

export default function StatsSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="glass rounded-2xl p-12 md:p-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <AnimatedCounter key={stat.label} {...stat} />
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
