import {
  Target,
  Eye,
  Heart,
  Compass,
  ShieldCheck,
  Globe2,
  Gem,
  Leaf,
} from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionReveal from "../components/shared/SectionReveal";
import GlassCard from "../components/shared/GlassCard";
import AnimatedCounter from "../components/shared/AnimatedCounter";

const ABOUT_HERO =
  "https://media.base44.com/images/public/6a0596407a210ecc0a92a916/beda0d3c5_generated_b1016b8d.png";
const VALUES_BG =
  "https://media.base44.com/images/public/6a0596407a210ecc0a92a916/6ce65ba05_generated_092b8377.png";

const coreValues = [
  {
    icon: Gem,
    title: "Excellence",
    desc: "Striving for the highest standards in every project we undertake.",
  },
  {
    icon: Heart,
    title: "Integrity",
    desc: "Operating with transparency, honesty, and ethical business practices.",
  },
  {
    icon: Compass,
    title: "Innovation",
    desc: "Embracing new technologies and creative approaches to problem-solving.",
  },
  {
    icon: ShieldCheck,
    title: "Safety",
    desc: "Maintaining rigorous safety protocols that protect our people and clients.",
  },
  {
    icon: Globe2,
    title: "Sustainability",
    desc: "Integrating environmentally responsible practices into every project.",
  },
  {
    icon: Leaf,
    title: "Collaboration",
    desc: "Building strong partnerships with clients, suppliers and our community.",
  },
];

const stats = [
  { target: 250, suffix: "+", label: "Projects Delivered" },
  { target: 15, suffix: "+", label: "Years in UAE" },
  { target: 50, suffix: "+", label: "Active Clients" },
  { target: 120, suffix: "+", label: "Professionals" },
];

export default function About() {
  return (
    <>
      <PageHero
        title="About Leentec"
        subtitle="Who We Are"
        image={ABOUT_HERO}
      />

      {/* Company Overview */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SectionReveal>
              <span className="text-primary text-xs font-semibold tracking-widest uppercase">
                Company Overview
              </span>
              <h2 className="text-3xl md:text-5xl font-bold font-playfair mt-4 mb-6">
                Engineering the Future of Built Environments
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Leentec is a premier engineering, interior design, and turnkey
                  solutions company headquartered in Dubai, UAE. Since our
                  inception, we have been at the forefront of delivering
                  exceptional built environments that seamlessly blend form,
                  function, and innovation.
                </p>
                <p>
                  Our multidisciplinary team of architects, engineers,
                  designers, and project managers works collaboratively to
                  transform visionary concepts into tangible spaces that inspire
                  and perform. From luxury residential interiors to large-scale
                  commercial fitouts, we bring unmatched expertise and passion
                  to every project.
                </p>
                <p>
                  With deep roots in the UAE market, we understand the unique
                  challenges and opportunities of building in this dynamic
                  region. Our comprehensive service offering ensures that
                  clients receive a seamless, end-to-end experience — from
                  initial concept through design, construction, and final
                  handover.
                </p>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.2}>
              <div className="glass rounded-2xl p-10">
                <div className="grid grid-cols-2 gap-8">
                  {stats.map((stat) => (
                    <AnimatedCounter key={stat.label} {...stat} />
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <SectionReveal>
              <GlassCard className="h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Target size={22} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold font-playfair">
                    Our Mission
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  To deliver world-class engineering and interior solutions that
                  exceed client expectations through innovation, quality
                  craftsmanship, and unwavering commitment to excellence. We aim
                  to be the trusted partner of choice for premium construction
                  and design projects across the UAE and beyond.
                </p>
              </GlassCard>
            </SectionReveal>

            <SectionReveal delay={0.15}>
              <GlassCard className="h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Eye size={22} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold font-playfair">
                    Our Vision
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  To be recognized as the leading premium engineering and
                  interior solutions provider in the Middle East — setting new
                  benchmarks for quality, innovation, and sustainability in the
                  built environment industry while creating spaces that inspire
                  and transform lives.
                </p>
              </GlassCard>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-primary text-xs font-semibold tracking-widest uppercase">
                Core Values
              </span>
              <h2 className="text-3xl md:text-5xl font-bold font-playfair mt-4">
                The Principles That Guide Us
              </h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, i) => (
              <GlassCard key={value.title} delay={i * 0.08}>
                <value.icon size={28} className="text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.desc}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-24 px-4 relative">
        <div className="absolute inset-0">
          <img
            src={VALUES_BG}
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-background/90" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-primary text-xs font-semibold tracking-widest uppercase">
                Our Approach
              </span>
              <h2 className="text-3xl md:text-5xl font-bold font-playfair mt-4 mb-6">
                How We Deliver Excellence
              </h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Discover",
                desc: "Understanding your vision, requirements, and objectives through in-depth consultation.",
              },
              {
                step: "02",
                title: "Design",
                desc: "Creating innovative design solutions that align with your goals and industry standards.",
              },
              {
                step: "03",
                title: "Execute",
                desc: "Delivering with precision using advanced construction methodologies and expert teams.",
              },
              {
                step: "04",
                title: "Deliver",
                desc: "Completing with quality assurance, client walk-through and comprehensive handover.",
              },
            ].map((item, i) => (
              <SectionReveal key={item.step} delay={i * 0.1}>
                <div className="text-center">
                  <div className="text-5xl font-bold text-primary/20 font-playfair mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionReveal>
            <div className="glass rounded-2xl p-12 md:p-16">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <span className="text-primary text-xs font-semibold tracking-widest uppercase">
                    Safety & Compliance
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold font-playfair mt-4 mb-6">
                    Committed to the Highest Standards
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Leentec maintains rigorous compliance with UAE building
                    codes, international safety standards, and environmental
                    regulations. Our HSE management system ensures that every
                    project is executed with the utmost regard for safety,
                    health, and environmental responsibility.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    We hold all necessary licenses, certifications, and
                    insurance coverage required for operations across the UAE,
                    giving our clients complete peace of mind.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    "ISO 9001 Certified",
                    "UAE Licensed",
                    "HSE Compliant",
                    "Fully Insured",
                  ].map((item) => (
                    <div
                      key={item}
                      className="glass-light rounded-xl p-6 text-center"
                    >
                      <ShieldCheck
                        size={24}
                        className="text-primary mx-auto mb-3"
                      />
                      <p className="text-sm font-medium">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
