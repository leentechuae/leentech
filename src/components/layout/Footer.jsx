import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Mail, Phone, Globe, ArrowUpRight } from "lucide-react";

const LOGO_URL =
  "https://media.base44.com/images/public/user_6a0593dd829610a73a75c856/1fd4f7f07_Gemini_Generated_Image_ho6yciho6yciho6y-2.png";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Careers", path: "/careers" },
  { label: "Contact", path: "/contact" },
];

const services = [
  "Interior Design",
  "Turnkey Solutions",
  "Fitout Services",
  "Project Management",
  "HVAC Solutions",
  "Maintenance",
];

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img
              src={LOGO_URL}
              alt="Leentec"
              className="h-8 mb-6 brightness-0 invert"
            />
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Premium engineering, interior design and turnkey solutions company
              delivering excellence across the UAE.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-foreground font-semibold mb-6 text-sm tracking-wider uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground text-sm hover:text-primary transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-foreground font-semibold mb-6 text-sm tracking-wider uppercase">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-muted-foreground text-sm hover:text-primary transition-colors duration-300"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-foreground font-semibold mb-6 text-sm tracking-wider uppercase">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm">
                <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                <span className="text-muted-foreground">
                  Office 105, Startup Router Business Center, Garhoud, Dubai
                </span>
              </li>
              <li className="flex gap-3 text-sm">
                <Mail size={16} className="text-primary mt-0.5 shrink-0" />
                <a
                  href="mailto:info@leentec.ae"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  info@leentec.ae
                </a>
              </li>
              <li className="flex gap-3 text-sm">
                <Phone size={16} className="text-primary mt-0.5 shrink-0" />
                <a
                  href="tel:+971501113950"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  +971 50 111 3950
                </a>
              </li>
              <li className="flex gap-3 text-sm">
                <Globe size={16} className="text-primary mt-0.5 shrink-0" />
                <a
                  href="https://www.leentec.ae"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  www.leentec.ae
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} Leentec. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-muted-foreground text-xs hover:text-primary transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-muted-foreground text-xs hover:text-primary transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
