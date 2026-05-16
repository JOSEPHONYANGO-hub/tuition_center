import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const contactCards = [
  {
    icon: <MapPin className="w-6 h-6 text-white" />,
    title: "Address",
    lines: ["Bristol Court, Ngong Road,", "Nairobi, Kenya"],
  },
  {
    icon: <Phone className="w-6 h-6 text-white" />,
    title: "Phone",
    lines: ["0743 762 521", "+254 769 999 041"],
  },
  {
    icon: <Mail className="w-6 h-6 text-white" />,
    title: "Email",
    lines: ["info@aspirelearninghub.co.ke"],
  },
  {
    icon: <Clock className="w-6 h-6 text-white" />,
    title: "Hours",
    lines: ["Mon – Fri", "8:00 AM – 5:00 PM"],
  },
];

export default function Contact() {
  return (
    <div className="flex flex-col w-full bg-background">
      {/* Page Header */}
      <section className="bg-primary text-white py-24 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="container mx-auto relative z-10 text-center max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent font-bold tracking-widest uppercase text-sm mb-6 block"
          >
            Contact
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-6xl font-bold leading-tight mb-6"
          >
            Let&apos;s talk about your{" "}
            <span className="italic text-accent">learner</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 leading-relaxed"
          >
            We&apos;d love to hear from you. Reach out by phone, email, WhatsApp
            or visit our centre at Bristol Court.
          </motion.p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactCards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
              >
                <Card
                  className="text-center border border-border/60 shadow-sm hover:shadow-md transition-shadow"
                  data-testid={`card-contact-${idx}`}
                >
                  <CardContent className="p-8 flex flex-col items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-md">
                      {card.icon}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground">
                      {card.title}
                    </h3>
                    <div className="space-y-1">
                      {card.lines.map((line, i) => (
                        <p key={i} className="text-muted-foreground text-sm">
                          {line}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map & Contact Form */}
      <section className="pb-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h2 className="font-serif text-2xl font-bold text-foreground">
                Find us
              </h2>
              <p className="text-muted-foreground">
                We are located at Bristol Court along Ngong Road in Nairobi.
              </p>
              <div className="rounded-3xl overflow-hidden shadow-lg border border-border/60 h-96">
                <iframe
                  title="Aspire Individual Learning Hub Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8282895882564!2d36.77604097579684!3d-1.2968174356197782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1a6b9cf7c8ff%3A0x88f5a3b1e7b5b5a1!2sBristol%20Court%2C%20Ngong%20Rd%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1716000000000!5m2!1sen!2ske"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  data-testid="iframe-map"
                />
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  Send a message
                </h2>
                <p className="mt-2 text-muted-foreground text-sm">
                  For a full admission application, please use the{" "}
                  <Link
                    href="/admissions"
                    className="text-primary font-medium hover:underline"
                    data-testid="link-admissions-page"
                  >
                    Admissions page
                  </Link>
                  .
                </p>
              </div>

              <Card className="shadow-lg border border-border/60">
                <CardContent className="p-8 space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Your name</Label>
                    <Input
                      id="contact-name"
                      placeholder="Full name"
                      data-testid="input-contact-name"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="contact-phone">Phone</Label>
                      <Input
                        id="contact-phone"
                        type="tel"
                        placeholder="0712 345 678"
                        data-testid="input-contact-phone"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-email">Email</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="you@example.com"
                        data-testid="input-contact-email"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-subject">Subject</Label>
                    <select
                      id="contact-subject"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      data-testid="select-contact-subject"
                    >
                      <option value="">General enquiry</option>
                      <option value="assessment">Book free assessment</option>
                      <option value="homeschooling">Homeschooling inquiry</option>
                      <option value="tuition">Tuition inquiry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-message">Message</Label>
                    <Textarea
                      id="contact-message"
                      placeholder="How can we help?"
                      rows={4}
                      data-testid="textarea-contact-message"
                    />
                  </div>

                  <Button
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90 text-white rounded-full h-12 font-semibold"
                    data-testid="button-send-message"
                  >
                    Send Message <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
