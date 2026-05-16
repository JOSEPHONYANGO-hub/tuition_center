import { Link, useLocation } from "wouter";
import { Phone, MapPin, Send, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import logoPath from "@assets/aspire/logo.png";
import { Button } from "@/components/ui/button";

export function Header() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/admissions", label: "Admissions" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className={`w-full flex flex-col z-50 sticky top-0 bg-white border-b border-border transition-shadow duration-300 ${scrolled ? "shadow-lg" : "shadow-sm"}`}>
      {/* Top Utility Bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4 md:px-8 text-xs font-medium flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            <span>Bristol Court, Ngong Road, Nairobi</span>
          </div>
          <div className="hidden sm:block w-px h-3 bg-primary-foreground/30" />
          <div className="flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5" />
            <span>0743 762 521 &middot; +254 769 999 041</span>
          </div>
        </div>
        <div className="hidden md:block opacity-90">
          Est. 2018 &middot; Excellence &middot; Integrity &middot; Discipline
        </div>
      </div>

      {/* Main Navigation */}
      <div className="px-4 md:px-8 py-4 flex justify-between items-center bg-white">
        <Link href="/" className="flex items-center gap-3 group" data-testid="link-home-logo">
          <img src={logoPath} alt="Aspire Logo" className="h-12 w-auto object-contain transition-transform group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-bold text-primary leading-none">Aspire</span>
            <span className="text-[0.65rem] tracking-widest text-muted-foreground font-semibold uppercase leading-tight mt-1">
              Individual Learning Hub
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition-colors hover:text-accent ${
                location === link.href ? "text-primary" : "text-foreground/80"
              }`}
              data-testid={`link-nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 shadow-sm" data-testid="button-enroll-nav">
            <Link href="/admissions">
              Enroll Today <Send className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <nav className="md:hidden bg-white border-t border-border flex flex-col p-4 space-y-4 shadow-lg absolute w-full left-0 top-full">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-lg font-medium p-2 rounded-md ${
                location === link.href ? "bg-muted text-primary" : "text-foreground"
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="w-full bg-primary mt-4" onClick={() => setIsMobileMenuOpen(false)}>
            <Link href="/admissions">
              Enroll Today <Send className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </nav>
      )}
    </header>
  );
}