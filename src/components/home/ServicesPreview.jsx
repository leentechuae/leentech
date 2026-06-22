import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Paintbrush,
  Building2,
  Wrench,
  HardHat,
  Snowflake,
  ClipboardCheck,
  Sofa,
} from "lucide-react";
import SectionReveal from "../shared/SectionReveal";
import GlassCard from "../shared/GlassCard";

const services = [
  {
    icon: Paintbrush,
    title: "Interior Design",
    desc: "Bespoke interior concepts that blend aesthetics with functionality for commercial and residential spaces.",
  },
  {
    icon: Sofa,
    title: "FFE Solutions",
    desc: "Complete furniture, fixtures and equipment procurement, installation and management services.",
  },
  {
    icon: Building2,
    title: "Turnkey Solutions",
    desc: "End-to-end project delivery from initial design through construction to final handover.",
  },
  {
    icon: HardHat,
    title: "Fitout Services",
    desc: "Premium commercial and retail fitout solutions tailored to your brand identity.",
  },
  {
    icon: ClipboardCheck,
    title: "Project Management",
    desc: "Expert oversight ensuring projects are delivered on time, within budget and to specification.",
  },
  {
    icon: Wrench,
    title: "Maintenance",
    desc: "Comprehensive building maintenance programs to protect your investment long-term.",
  },
  {
    icon: Snowflake,
    title: "HVAC Solutions",
    desc: "Advanced heating, ventilation and air conditioning systems for optimal indoor comfort.",
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-primary text-xs font-semibold tracking-widest uppercase">
                What We Do
              </span>
              <h2 className="text-3xl md:text-5xl font-bold font-playfair mt-4">
                Our Core Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all"
            >
              View All Services <ArrowUpRight size={16} />
            </Link>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <GlassCard
              key={service.title}
              delay={i * 0.08}
              className="hover:-translate-y-1 cursor-pointer"
            >
              <service.icon size={28} className="text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.desc}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
