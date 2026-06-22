import React from "react";
import { Gem, Heart, Compass, TrendingUp } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionReveal from "../components/shared/SectionReveal";
import GlassCard from "../components/shared/GlassCard";
import OpenPositions from "../components/careers/OpenPositions";

const CAREERS_HERO =
  "https://media.base44.com/images/public/6a0596407a210ecc0a92a916/beda0d3c5_generated_b1016b8d.png";

const whyJoinUs = [
  {
    icon: Gem,
    title: "Meaningful Work",
    desc: "Be part of landmark engineering and interior design projects across the UAE.",
  },
  {
    icon: TrendingUp,
    title: "Growth Opportunities",
    desc: "Continuous learning, mentorship, and a clear path for career advancement.",
  },
  {
    icon: Heart,
    title: "Great Culture",
    desc: "A collaborative, respectful team that values every voice and contribution.",
  },
  {
    icon: Compass,
    title: "Innovation First",
    desc: "Work with the latest tools and methodologies in the built environment industry.",
  },
];

export default function Careers() {
  return (
    <>
      <PageHero
        title="Careers at Leentec"
        subtitle="Join Our Team"
        image={CAREERS_HERO}
      />

      {/* Why Join Us */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-primary text-xs font-semibold tracking-widest uppercase">
                Why Leentec
              </span>
              <h2 className="text-3xl md:text-5xl font-bold font-playfair mt-4 mb-6">
                Build Your Career With Us
              </h2>
              <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                We're always looking for talented, passionate people to help
                us shape exceptional built environments across the region.
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyJoinUs.map((item, i) => (
              <GlassCard key={item.title} delay={i * 0.08}>
                <item.icon size={28} className="text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <OpenPositions />
    </>
  );
}
