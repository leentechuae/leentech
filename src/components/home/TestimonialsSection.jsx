import React from "react";
import { Quote } from "lucide-react";
import SectionReveal from "../shared/SectionReveal";
import GlassCard from "../shared/GlassCard";

const testimonials = [
  {
    quote:
      "Leentec transformed our office space beyond our expectations. Their attention to detail and project management was impeccable.",
    name: "Ahmed Al Maktoum",
    role: "CEO, Al Maktoum Holdings",
  },
  {
    quote:
      "From design to handover, the team delivered a turnkey solution that perfectly aligned with our brand vision. Highly recommended.",
    name: "Sarah Johnson",
    role: "Director, Sterling Properties",
  },
  {
    quote:
      "Professional, reliable, and innovative. Leentec is our go-to partner for all interior fitout and engineering projects.",
    name: "Khalid Al Rashid",
    role: "VP Operations, Gulf Enterprises",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-primary text-xs font-semibold tracking-widest uppercase">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-playfair mt-4">
              What Our Clients Say
            </h2>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <GlassCard key={t.name} delay={i * 0.12}>
              <Quote size={24} className="text-primary/30 mb-4" />
              <p className="text-secondary-foreground text-sm leading-relaxed mb-6 italic">
                "{t.quote}"
              </p>
              <div>
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.role}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
