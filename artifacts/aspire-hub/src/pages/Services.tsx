import { motion } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle2, BookOpen, Calculator, Target, Award, Sun, Users2, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: <BookOpen className="w-6 h-6 text-primary" />,
    title: "Homeschooling",
    color: "text-primary",
    borderColor: "border-l-primary",
    desc: "Structured primary and secondary homeschooling tailored to your learner's pace and curriculum.",
    features: [
      "CBC, 8-4-4 and IGCSE curricula",
      "Daily structured timetable",
      "Termly progress reports",
      "Co-curricular & life skills",
    ],
  },
  {
    icon: <Calculator className="w-6 h-6 text-secondary" />,
    title: "Tuition in Core Subjects",
    color: "text-secondary",
    borderColor: "border-l-secondary",
    desc: "One-on-one and small-group tuition that strengthens fundamentals and builds confidence.",
    features: [
      "English, Kiswahili & languages",
      "Mathematics & Sciences",
      "Humanities & Social Studies",
      "Topical drills & past-paper practice",
    ],
  },
  {
    icon: <Target className="w-6 h-6 text-primary" />,
    title: "Remedial & Catch-up",
    color: "text-primary",
    borderColor: "border-l-primary",
    desc: "Targeted support for learners who need to bridge gaps and rebuild momentum.",
    features: [
      "Diagnostic assessment first",
      "Tailored intervention plan",
      "Confidence & study-skills coaching",
      "Regular parent feedback",
    ],
  },
  {
    icon: <Award className="w-6 h-6 text-secondary" />,
    title: "Exam Preparation",
    color: "text-secondary",
    borderColor: "border-l-secondary",
    desc: "Focused coaching for KCPE, KCSE, and IGCSE candidates.",
    features: [
      "Past-paper intensive practice",
      "Exam technique coaching",
      "Subject-specific revision",
      "Timed mock assessments",
    ],
  },
  {
    icon: <Sun className="w-6 h-6 text-primary" />,
    title: "Holiday Programmes",
    color: "text-primary",
    borderColor: "border-l-primary",
    desc: "Structured holiday tuition and enrichment camps to keep learning on track.",
    features: [
      "Holiday bootcamps",
      "Subject revision",
      "Life & study skills",
      "Creative enrichment activities",
    ],
  },
  {
    icon: <Users2 className="w-6 h-6 text-secondary" />,
    title: "Adult Learning",
    color: "text-secondary",
    borderColor: "border-l-secondary",
    desc: "Literacy and skills programmes designed for adult learners at every stage.",
    features: [
      "Functional literacy",
      "Numeracy skills",
      "Life skills coaching",
      "Flexible scheduling",
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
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
            Programs &amp; Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-6xl font-bold leading-tight mb-6"
          >
            Programs designed for every{" "}
            <span className="italic text-accent">stage of learning</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 leading-relaxed"
          >
            From primary foundations to exam preparation and adult literacy —
            there is a place for every learner at Aspire.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {services.map((service, idx) => (
              <motion.div key={idx} variants={cardVariants}>
                <Card
                  className={`h-full border-l-4 ${service.borderColor} shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white`}
                  data-testid={`card-service-${idx}`}
                >
                  <CardContent className="p-8 flex flex-col gap-5 h-full">
                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center shrink-0">
                      {service.icon}
                    </div>
                    <div>
                      <h3
                        className={`font-serif text-2xl font-bold mb-3 ${service.color}`}
                      >
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {service.desc}
                      </p>
                    </div>
                    <ul className="space-y-2 mt-auto">
                      {service.features.map((f, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-2.5 text-sm text-foreground/80"
                        >
                          <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-muted/50 border-y border-border">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              Not sure which program is right for your learner?
            </h2>
            <p className="text-muted-foreground text-lg">
              Book a free assessment and we will recommend the best fit based on
              your learner&apos;s needs and goals.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-6 h-auto text-base font-semibold shadow"
              data-testid="button-book-assessment"
            >
              <Link href="/admissions">
                Book a Free Assessment <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
