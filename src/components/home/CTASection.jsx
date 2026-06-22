import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionReveal from "../shared/SectionReveal";

export default function CTASection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionReveal>
          <div className="relative rounded-3xl overflow-hidden p-12 md:p-20 text-center">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20" />
            <div className="absolute inset-0 glass" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold font-playfair mb-6">
                Ready to Build Something{" "}
                <span className="text-primary">Extraordinary?</span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-10 text-lg">
                Let's discuss your next project. Our team is ready to bring your
                vision to life with precision and excellence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 group"
                >
                  Start Your Project
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
                <a
                  href="https://wa.me/971501113950"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 glass-light text-foreground font-semibold rounded-lg hover:border-primary/30 transition-all duration-300"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
