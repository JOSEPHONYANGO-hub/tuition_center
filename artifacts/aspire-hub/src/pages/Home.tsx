import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Star, BookOpen, Calculator, Target, Users, BookMarked } from "lucide-react";
import heroPath from "@assets/aspire/hero.jpg";
import { motion } from "framer-motion";

const partners = [
  {
    name: "International Baccalaureate",
    short: "IB",
    tagline: "IB World School recognition",
    color: "#003087",
    bg: "#e8eef8",
    imgSrc: "https://upload.wikimedia.org/wikipedia/en/thumb/7/74/International_Baccalaureate_Logo.svg/320px-International_Baccalaureate_Logo.svg.png",
  },
  {
    name: "Kenya National Examinations Council",
    short: "KNEC",
    tagline: "KCPE & KCSE examination body",
    color: "#006400",
    bg: "#e8f5e9",
    imgSrc: "https://www.knec.ac.ke/images/knec_logo.png",
  },
  {
    name: "Cambridge International Education",
    short: "CIE",
    tagline: "Cambridge IGCSE & A-Level",
    color: "#003865",
    bg: "#e8eef6",
    imgSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Cambridge_Assessment_International_Education_logo.svg/320px-Cambridge_Assessment_International_Education_logo.svg.png",
  },
  {
    name: "Pearson Edexcel International",
    short: "EDX",
    tagline: "International GCSE & A-Level",
    color: "#0066cc",
    bg: "#e8f0fc",
    imgSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Edexcel_Logo.svg/320px-Edexcel_Logo.svg.png",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroPath} 
            alt="Students studying" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-primary/85 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/70 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-8 py-20 flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-white/90 text-xs font-bold tracking-widest uppercase mb-8"
          >
            <Star className="w-3.5 h-3.5 text-accent fill-accent" />
            Est. 2018 &middot; Nairobi
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white max-w-4xl leading-tight mb-8"
          >
            Personalized learning that helps every student <span className="text-accent italic">aspire</span> higher.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mb-12 leading-relaxed"
          >
            A private homeschool and tuition centre delivering high-quality, learner-centered education for academic excellence and holistic development.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-primary-foreground font-semibold px-8 py-6 rounded-full text-base h-auto">
              <Link href="/admissions">
                Book a Free Assessment <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-6 rounded-full text-base h-auto">
              <Link href="/services">
                Explore Programs
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-4 block">Our Services</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">A program tailored to every learner</h2>
            <p className="text-muted-foreground text-lg">
              We meet students where they are, offering flexible and structured programs designed to build confidence and mastery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <BookOpen className="w-8 h-8 text-primary" />,
                title: "Homeschooling",
                desc: "Structured primary and secondary homeschooling tailored to your learner's pace, covering CBC, 8-4-4, and IGCSE curricula."
              },
              {
                icon: <Calculator className="w-8 h-8 text-secondary" />,
                title: "Core Subject Tuition",
                desc: "One-on-one and small-group tuition that strengthens fundamentals and builds confidence in Maths, Sciences, and Languages."
              },
              {
                icon: <Target className="w-8 h-8 text-accent" />,
                title: "Exam Preparation",
                desc: "Focused coaching for KCPE, KCSE, and IGCSE candidates with past-paper intensive practice and exam technique coaching."
              }
            ].map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card className="h-full border-border/50 hover:border-primary/20 hover:shadow-lg transition-all duration-300 bg-white group">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-4">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {service.desc}
                    </p>
                    <Link href="/services" className="inline-flex items-center text-primary font-semibold hover:text-accent transition-colors">
                      Learn more <ArrowRight className="ml-1 w-4 h-4" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Button variant="ghost" asChild className="text-primary hover:text-primary hover:bg-primary/5 font-medium rounded-full px-6">
              <Link href="/services">View all 6 programs <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        {/* Subtle pattern background */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}></div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <span className="text-accent font-bold tracking-widest uppercase text-sm block">About Us</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight">
                Built around the <span className="italic text-accent">individual</span>.
              </h2>
              <p className="text-white/80 text-lg leading-relaxed">
                Since 2018, Aspire has provided a haven for learners who thrive outside the traditional classroom model. We believe that every student has unique potential, and our role is to provide the tailored support needed to unlock it.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-4 border-t border-white/10">
                <div>
                  <div className="text-4xl font-bold text-accent mb-2">100%</div>
                  <div className="text-sm font-medium text-white/70 uppercase tracking-wide">Personalized Plans</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-accent mb-2">Yr-round</div>
                  <div className="text-sm font-medium text-white/70 uppercase tracking-wide">Rolling Admissions</div>
                </div>
              </div>
              <div className="pt-6">
                <Button asChild className="bg-white text-primary hover:bg-white/90 rounded-full px-8 py-6 h-auto font-semibold">
                  <Link href="/about">Discover our approach</Link>
                </Button>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-4 pt-12">
                <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-sm border border-white/10">
                  <Users className="w-8 h-8 text-accent mb-4" />
                  <h4 className="font-semibold text-lg mb-2">Small Groups</h4>
                  <p className="text-sm text-white/70">Ensuring maximum attention for every learner.</p>
                </div>
                <div className="bg-white/5 p-6 rounded-3xl backdrop-blur-sm border border-white/10">
                  <BookMarked className="w-8 h-8 text-secondary mb-4" />
                  <h4 className="font-semibold text-lg mb-2">Multiple Curricula</h4>
                  <p className="text-sm text-white/70">Expertise in CBC, 8-4-4, and IGCSE systems.</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-white/5 p-6 rounded-3xl backdrop-blur-sm border border-white/10">
                  <Target className="w-8 h-8 text-secondary mb-4" />
                  <h4 className="font-semibold text-lg mb-2">Goal-Oriented</h4>
                  <p className="text-sm text-white/70">Clear milestones and regular progress reports.</p>
                </div>
                <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-sm border border-white/10">
                  <BookOpen className="w-8 h-8 text-accent mb-4" />
                  <h4 className="font-semibold text-lg mb-2">Holistic Growth</h4>
                  <p className="text-sm text-white/70">Focusing on academics and essential life skills.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Curriculum Partners & Accreditations */}
      <section className="py-16 bg-background border-t border-border/50">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-secondary font-bold tracking-widest uppercase text-xs mb-3 block">Accredited & Recognised</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary">Curriculum Partners</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto text-sm">
              Our programmes are aligned with globally recognised examination boards and accreditation bodies.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((partner, idx) => (
              <motion.div
                key={partner.short}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white border border-border/60 hover:border-primary/20 hover:shadow-md transition-all duration-300 group"
              >
                <div
                  className="w-full h-16 flex items-center justify-center rounded-xl overflow-hidden"
                  style={{ backgroundColor: partner.bg }}
                >
                  <img
                    src={partner.imgSrc}
                    alt={partner.name}
                    className="max-h-12 max-w-[140px] w-auto object-contain"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = "none";
                      const badge = target.nextElementSibling as HTMLElement | null;
                      if (badge) badge.style.display = "flex";
                    }}
                  />
                  <span
                    className="hidden items-center justify-center w-12 h-12 rounded-full text-white text-sm font-bold"
                    style={{ backgroundColor: partner.color, display: "none" }}
                  >
                    {partner.short}
                  </span>
                </div>
                <div className="text-center">
                  <p className="font-semibold text-sm text-foreground leading-snug">{partner.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{partner.tagline}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}