import { motion } from "framer-motion";
import { CheckCircle2, Target, Eye, BookOpen, Heart, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <div className="flex flex-col w-full bg-background">
      {/* Page Header */}
      <section className="bg-primary text-white py-24 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="container mx-auto relative z-10 text-center max-w-4xl">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent font-bold tracking-widest uppercase text-sm mb-6 block"
          >
            About Us
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-6xl font-bold leading-tight mb-6"
          >
            A learning centre built around the <span className="italic text-accent">individual</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 leading-relaxed"
          >
            Established in 2018, Aspire is dedicated to providing accessible, high-quality, personalized education that equips learners for success.
          </motion.p>
        </div>
      </section>

      {/* Who We Are & Vision/Mission */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-muted"
            >
              <img 
                src="/images/about-study.png" 
                alt="Students studying in a bright library" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-3xl"></div>
            </motion.div>

            <div className="space-y-12">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Who we are</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Aspire Individual Learning Hub is a premier educational centre located along Ngong Road in Nairobi. We specialize in offering a supportive, focused environment where students receive the individualized attention they need to excel academically and grow personally.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Whether through full-time homeschooling, targeted tuition, or specialized exam preparation, our experienced tutors adapt to each learner's unique pace and style.
                </p>
              </motion.div>

              <div className="grid gap-6">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  <Card className="border-l-4 border-l-primary shadow-md">
                    <CardContent className="p-6 flex gap-4">
                      <div className="mt-1 shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Eye className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold text-xl mb-2">Our Vision</h3>
                        <p className="text-muted-foreground">To be a leading centre of excellence in homeschooling and tuition services in Kenya.</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <Card className="border-l-4 border-l-accent shadow-md">
                    <CardContent className="p-6 flex gap-4">
                      <div className="mt-1 shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                        <Target className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-bold text-xl mb-2">Our Mission</h3>
                        <p className="text-muted-foreground">To provide accessible, high-quality, personalized education that equips learners with the knowledge, skills and confidence needed for success.</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives & Approach */}
      <section className="py-24 bg-muted/50 border-y border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Objectives */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <span className="text-secondary font-bold tracking-widest uppercase text-sm block">Our Objectives</span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">What drives us forward</h2>
              </div>
              
              <ul className="space-y-4">
                {[
                  "To deliver personalized education tailored to individual learner needs.",
                  "To foster academic excellence across primary, secondary, and adult learning levels.",
                  "To bridge knowledge gaps through effective remedial programs.",
                  "To prepare candidates thoroughly for national and international exams.",
                  "To nurture holistic development by integrating life skills into education."
                ].map((obj, i) => (
                  <li key={i} className="flex gap-4 p-4 bg-white rounded-2xl shadow-sm border border-border/50">
                    <CheckCircle2 className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                    <span className="text-foreground/80 font-medium">{obj}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Approach */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <span className="text-primary font-bold tracking-widest uppercase text-sm block">Our Approach</span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Core values in practice</h2>
              </div>

              <div className="grid gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-border/50">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-accent/20 p-2 rounded-lg text-accent"><BookOpen className="w-5 h-5" /></div>
                    <h3 className="font-bold text-lg">Excellence</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">We maintain high academic standards, utilizing evidence-based teaching methods and rigorous assessment to ensure every student reaches their maximum potential.</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-border/50">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-primary/10 p-2 rounded-lg text-primary"><Shield className="w-5 h-5" /></div>
                    <h3 className="font-bold text-lg">Integrity</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">We believe in transparent communication with parents and honest feedback for students, building a foundation of trust that supports effective learning.</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-border/50">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-secondary/10 p-2 rounded-lg text-secondary"><Heart className="w-5 h-5" /></div>
                    <h3 className="font-bold text-lg">Discipline</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">Beyond academics, we instil the habits of focus, consistency, and self-management that serve our learners long after they have left the classroom.</p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}