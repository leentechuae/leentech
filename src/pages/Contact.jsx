import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { MapPin, Mail, Phone, Globe, Clock, Send } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionReveal from "../components/shared/SectionReveal";
import GlassCard from "../components/shared/GlassCard";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const CONTACT_HERO =
  "https://media.base44.com/images/public/6a0596407a210ecc0a92a916/80517acb5_generated_5e638ed8.png";

const departmentLabels = {
  sales: "Sales Team",
  operations: "Operations Team",
  hr: "HR Team",
};

const CONTACT_RECIPIENT_EMAIL = "leentechuae@gmail.com";

const contactInfo = [
  {
    icon: MapPin,
    label: "Visit Us",
    value: "Office 105, Startup Router Business Center, Garhoud, Dubai",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "info@leentec.ae",
    href: "mailto:info@leentec.ae",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+971 50 111 3950",
    href: "tel:+971501113950",
  },
  {
    icon: Globe,
    label: "Website",
    value: "www.leentec.ae",
    href: "https://www.leentec.ae",
  },
];

const officeHours = [
  { day: "Monday – Friday", hours: "9:00 AM – 6:00 PM" },
  { day: "Saturday", hours: "9:00 AM – 1:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.department || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSending(true);
    const departmentLabel = departmentLabels[form.department];
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          to_email: CONTACT_RECIPIENT_EMAIL,
          subject: `[${departmentLabel}] New message from ${form.name}`,
          from_name: form.name,
          from_email: form.email,
          phone: form.phone,
          department: departmentLabel,
          message: form.message,
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
      );
      toast.success("Message sent successfully! We will get back to you soon.");
      setForm({ name: "", email: "", phone: "", department: "", message: "" });
    } catch(error) {
console.error(error)
      toast.error("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Get In Touch"
        image={CONTACT_HERO}
      />

      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <SectionReveal>
                <h2 className="text-3xl font-bold font-playfair mb-6">
                  Let's Start a Conversation
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Whether you have a project in mind or need expert
                  consultation, our team is ready to assist you. Reach out
                  through any channel below.
                </p>
              </SectionReveal>

              {contactInfo.map((item, i) => (
                <SectionReveal key={item.label} delay={i * 0.1}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-foreground hover:text-primary transition-colors font-medium text-sm"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-foreground font-medium text-sm">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                </SectionReveal>
              ))}

              {/* Office Hours */}
              <SectionReveal delay={0.3}>
                <GlassCard>
                  <div className="flex items-center gap-2 mb-4">
                    <Clock size={18} className="text-primary" />
                    <h3 className="font-semibold">Office Hours</h3>
                  </div>
                  <div className="space-y-2">
                    {officeHours.map((item) => (
                      <div
                        key={item.day}
                        className="flex justify-between text-sm"
                      >
                        <span className="text-muted-foreground">
                          {item.day}
                        </span>
                        <span className="font-medium">{item.hours}</span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </SectionReveal>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <SectionReveal delay={0.15}>
                <div className="glass rounded-2xl p-8 md:p-10">
                  <h3 className="text-2xl font-bold font-playfair mb-6">
                    Send Us a Message
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label className="text-sm text-muted-foreground">
                          Full Name *
                        </Label>
                        <Input
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                          placeholder="John Doe"
                          className="bg-secondary/50 border-border"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm text-muted-foreground">
                          Email Address *
                        </Label>
                        <Input
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          placeholder="john@example.com"
                          className="bg-secondary/50 border-border"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label className="text-sm text-muted-foreground">
                          Phone Number
                        </Label>
                        <Input
                          type="tel"
                          value={form.phone}
                          onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                          }
                          placeholder="+971 50 000 0000"
                          className="bg-secondary/50 border-border"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm text-muted-foreground">
                          Department *
                        </Label>
                        <Select
                          value={form.department}
                          onValueChange={(v) =>
                            setForm({ ...form, department: v })
                          }
                        >
                          <SelectTrigger className="bg-secondary/50 border-border">
                            <SelectValue placeholder="Select Department" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="sales">Sales Team</SelectItem>
                            <SelectItem value="operations">
                              Operations Team
                            </SelectItem>
                            <SelectItem value="hr">HR Team</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm text-muted-foreground">
                        Message *
                      </Label>
                      <Textarea
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        placeholder="Tell us about your project..."
                        className="bg-secondary/50 border-border min-h-[140px]"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={sending}
                      className="w-full bg-primary text-primary-foreground font-semibold py-6 hover:bg-primary/90 transition-all"
                    >
                      {sending ? (
                        "Sending..."
                      ) : (
                        <span className="flex items-center gap-2">
                          <Send size={18} /> Send Message
                        </span>
                      )}
                    </Button>
                  </form>
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="px-4 pb-24">
        <div className="max-w-7xl mx-auto">
          <SectionReveal>
            <div className="rounded-2xl overflow-hidden border border-border h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.5!2d55.35!3d25.245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDE0JzQyLjAiTiA1NcKwMjEnMDAuMCJF!5e0!3m2!1sen!2sae!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Leentec Office Location"
              />
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
