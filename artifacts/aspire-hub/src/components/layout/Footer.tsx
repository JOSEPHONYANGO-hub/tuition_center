import { Link } from "wouter";
import logoPath from "@assets/aspire/logo.png";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background/90 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-lg inline-flex">
                <img src={logoPath} alt="Aspire Logo" className="h-10 w-auto" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold text-white leading-none">Aspire</span>
                <span className="text-[0.6rem] tracking-widest text-background/70 font-semibold uppercase leading-tight mt-1">
                  Individual Learning Hub
                </span>
              </div>
            </div>
            <p className="text-sm text-background/70 leading-relaxed pr-4">
              A private homeschool and tuition centre delivering high-quality, learner-centered education for academic excellence and holistic development.
            </p>
            <div className="flex items-center gap-4 text-accent text-sm font-semibold">
              <span>Excellence</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
              <span>Integrity</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
              <span>Discipline</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Programs & Services" },
                { href: "/admissions", label: "Admissions" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-6">Our Programs</h3>
            <ul className="space-y-3">
              <li className="text-sm text-background/80">Homeschooling</li>
              <li className="text-sm text-background/80">Tuition in Core Subjects</li>
              <li className="text-sm text-background/80">Remedial & Catch-up</li>
              <li className="text-sm text-background/80">Exam Preparation</li>
              <li className="text-sm text-background/80">Holiday Programmes</li>
              <li className="text-sm text-background/80">Adult Learning</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm">Bristol Court, Ngong Road<br />Nairobi, Kenya</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm">0743 762 521<br />+254 769 999 041</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm">info@aspirelearninghub.co.ke</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm">Mon - Fri: 8:00 AM - 5:00 PM<br />Sat - Sun: Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-background/50">
            &copy; {currentYear} Aspire Individual Learning Hub. All rights reserved.
          </p>
          <div className="flex gap-4">
            <span className="text-xs text-background/50 hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="text-xs text-background/50 hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}