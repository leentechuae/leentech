import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Paintbrush,
  Sofa,
  Building2,
  HardHat,
  ClipboardCheck,
  Wrench,
  Snowflake,
  Hammer,
  Palette,
  Grid3X3,
  Layers,
  GlassWater,
  Columns3,
  SquareStack,
  Zap,
  Droplets,
  Scissors,
  TreePine,
} from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionReveal from "../components/shared/SectionReveal";
import GlassCard from "../components/shared/GlassCard";

const SERVICES_HERO =
  "https://media.base44.com/images/public/6a0596407a210ecc0a92a916/4d91a926e_generated_02b80706.png";

const mainServices = [
  {
    icon: Paintbrush,
    title: "Interior Design",
    image:
      "https://media.base44.com/images/public/6a0596407a210ecc0a92a916/3c9af91e6_generated_d6a8fd6a.png",
    desc: "Our award-caliber interior design team creates bespoke environments that reflect your brand identity and elevate occupant experience. From concept mood boards to detailed 3D visualization, we craft spaces that are as functional as they are beautiful.",
    features: [
      "Space Planning & Optimization",
      "3D Visualization & Rendering",
      "Material Selection & Specification",
      "Custom Furniture Design",
      "Lighting Design & Consultancy",
    ],
  },
  {
    icon: Sofa,
    title: "FFE Solutions",
    image:
      "https://media.base44.com/images/public/6a0596407a210ecc0a92a916/1fbfe74ab_generated_20c84387.png",
    desc: "Comprehensive Furniture, Fixtures & Equipment solutions encompassing procurement, logistics, installation, and asset management. We source premium products from global manufacturers to furnish spaces that meet the highest standards.",
    features: [
      "Global Sourcing & Procurement",
      "Logistics & Warehousing",
      "Professional Installation",
      "Quality Inspection",
      "Asset Management",
    ],
  },
  {
    icon: Building2,
    title: "Turnkey Solutions",
    image:
      "https://media.base44.com/images/public/6a0596407a210ecc0a92a916/ccd56ea39_generated_3f19a73f.png",
    desc: "End-to-end project delivery where Leentec manages every aspect — from initial design and engineering through construction, fit-out, and final handover. One point of contact, complete accountability, and seamless execution.",
    features: [
      "Single Point Accountability",
      "Design-Build Integration",
      "Value Engineering",
      "Timeline Optimization",
      "Quality Assurance",
    ],
  },
  {
    icon: HardHat,
    title: "Fitout Services",
    image:
      "https://media.base44.com/images/public/6a0596407a210ecc0a92a916/bda08084b_generated_3d5d93a7.png",
    desc: "Premium commercial, retail, and hospitality fit-out solutions tailored to your brand. Our experienced teams deliver shell-and-core to Category A and B fit-outs with precision and craftsmanship.",
    features: [
      "Shell & Core Works",
      "Category A & B Fitouts",
      "Retail & F&B Fitouts",
      "Office Fitouts",
      "Hospitality Fitouts",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Project Management",
    image:
      "https://media.base44.com/images/public/6a0596407a210ecc0a92a916/ccfc911b8_generated_9e2a6a03.png",
    desc: "Expert project oversight ensuring that your projects are delivered on time, within budget, and to the highest quality standards. Our PMP-certified project managers bring discipline and transparency to every engagement.",
    features: [
      "Cost Management",
      "Schedule Control",
      "Quality Assurance",
      "Risk Mitigation",
      "Stakeholder Reporting",
    ],
  },
  {
    icon: Wrench,
    title: "Maintenance Services",
    image:
      "https://media.base44.com/images/public/6a0596407a210ecc0a92a916/cffb4498c_generated_664e37e0.png",
    desc: "Comprehensive preventive and corrective maintenance programs designed to protect your investment and ensure optimal building performance year-round.",
    features: [
      "Preventive Maintenance",
      "Corrective Maintenance",
      "Facility Management",
      "Emergency Response",
      "Condition Assessments",
    ],
  },
  {
    icon: Snowflake,
    title: "HVAC / AC Solutions",
    image:
      "https://media.base44.com/images/public/6a0596407a210ecc0a92a916/caabc1d0b_generated_7de9149f.png",
    desc: "Advanced heating, ventilation, air conditioning, and air filtration systems designed for the UAE climate. We deliver energy-efficient solutions that ensure optimal indoor air quality and occupant comfort.",
    features: [
      "System Design & Engineering",
      "Installation & Commissioning",
      "Duct Fabrication",
      "Air Filtration Systems",
      "Energy Optimization",
    ],
  },
];

const contractingServices = [
  {
    icon: Palette,
    title: "Painting Contracting",
    desc: "Premium interior and exterior painting with high-grade finishes.",
  },
  {
    icon: Layers,
    title: "Decoration Works",
    desc: "Custom decorative finishes, wallcoverings, and accent features.",
  },
  {
    icon: Grid3X3,
    title: "False Ceiling",
    desc: "Gypsum, mineral fiber, metal, and designer ceiling installations.",
  },
  {
    icon: Columns3,
    title: "Light Partitions",
    desc: "Drywall, glass, and modular partition systems for flexible spaces.",
  },
  {
    icon: GlassWater,
    title: "Glass Installation",
    desc: "Frameless glass, shower enclosures, and structural glazing.",
  },
  {
    icon: SquareStack,
    title: "Aluminium Works",
    desc: "Aluminium windows, doors, cladding, and curtain wall systems.",
  },
  {
    icon: Grid3X3,
    title: "Floor Tiling",
    desc: "Marble, porcelain, ceramic, and natural stone floor installations.",
  },
  {
    icon: Grid3X3,
    title: "Wall Tiling",
    desc: "Feature walls, bathroom tiling, and mosaic installations.",
  },
  {
    icon: Zap,
    title: "Electrical Fittings",
    desc: "Complete electrical installations, wiring, and smart systems.",
  },
  {
    icon: Hammer,
    title: "Plaster Works",
    desc: "Professional plastering, skimming, and decorative plaster finishes.",
  },
  {
    icon: Droplets,
    title: "Plumbing",
    desc: "Complete plumbing installations and sanitary fitting services.",
  },
  {
    icon: Droplets,
    title: "Sanitary Installations",
    desc: "Premium bathroom fixtures, fittings, and sanitary ware.",
  },
  {
    icon: Scissors,
    title: "Carpentry Works",
    desc: "Custom joinery, cabinetry, and bespoke woodwork installations.",
  },
  {
    icon: TreePine,
    title: "Wood Flooring",
    desc: "Engineered hardwood, laminate, and parquet flooring installations.",
  },
];

export default function Services() {
  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="What We Deliver"
        image={SERVICES_HERO}
      />

      {/* Main Services */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionReveal>
            <div className="text-center mb-20">
              <span className="text-primary text-xs font-semibold tracking-widest uppercase">
                Core Services
              </span>
              <h2 className="text-3xl md:text-5xl font-bold font-playfair mt-4 mb-6">
                Comprehensive Engineering Solutions
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                From concept to completion, our integrated service offering
                covers every aspect of your project needs.
              </p>
            </div>
          </SectionReveal>

          <div className="space-y-16">
            {mainServices.map((service, i) => (
              <SectionReveal key={service.title}>
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
                >
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="rounded-2xl overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-[350px] object-cover"
                      />
                    </div>
                  </div>
                  <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <service.icon size={20} className="text-primary" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold font-playfair">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {service.desc}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.features.map((f) => (
                        <div
                          key={f}
                          className="flex items-center gap-2 text-sm text-secondary-foreground"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contracting Services */}
      <section className="py-24 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-primary text-xs font-semibold tracking-widest uppercase">
                Contracting Services
              </span>
              <h2 className="text-3xl md:text-5xl font-bold font-playfair mt-4 mb-6">
                Specialized Contracting
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our specialized contracting divisions deliver expert workmanship
                across all building trades.
              </p>
            </div>
          </SectionReveal>

          <div className="flex flex-wrap justify-center gap-4 [&>*]:flex-grow-0 [&>*]:basis-full sm:[&>*]:basis-[calc(50%-8px)] lg:[&>*]:basis-[calc(33.333%-11px)] xl:[&>*]:basis-[calc(25%-12px)]">
            {contractingServices.map((service, i) => (
              <GlassCard
                key={service.title}
                delay={i * 0.04}
                className="hover:-translate-y-1"
              >
                <service.icon size={22} className="text-primary mb-3" />
                <h4 className="font-semibold text-sm mb-1">{service.title}</h4>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {service.desc}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionReveal>
            <div className="glass rounded-2xl p-12 md:p-16 text-center">
              <h2 className="text-3xl md:text-4xl font-bold font-playfair mb-4">
                Need a <span className="text-primary">Custom Solution?</span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                Every project is unique. Contact our team to discuss your
                specific requirements and receive a tailored proposal.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-300 group"
              >
                Request a Proposal{" "}
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
