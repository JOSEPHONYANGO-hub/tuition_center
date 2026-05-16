import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  FileText,
  CalendarCheck,
  UserCheck,
  PlayCircle,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const steps = [
  {
    num: "01",
    icon: <FileText className="w-6 h-6 text-primary" />,
    title: "Submit application",
    desc: "Complete the admission form online or at our centre.",
  },
  {
    num: "02",
    icon: <CalendarCheck className="w-6 h-6 text-secondary" />,
    title: "Free assessment",
    desc: "We schedule a complimentary academic assessment.",
  },
  {
    num: "03",
    icon: <UserCheck className="w-6 h-6 text-primary" />,
    title: "Personalized plan",
    desc: "A learning plan, schedule and tutor are matched to your learner.",
  },
  {
    num: "04",
    icon: <PlayCircle className="w-6 h-6 text-secondary" />,
    title: "Confirm &amp; begin",
    desc: "Complete enrollment, settle fees, and start lessons.",
  },
];

const requirements = [
  "Completed admission form (online or at our centre)",
  "Copy of learner's birth certificate or ID",
  "Most recent school report or transcript (if applicable)",
  "Two passport-size photographs of the learner",
  "Previous academic records (if available)",
];

const terms = [
  { label: "TERM 1", period: "January – April" },
  { label: "TERM 2", period: "May – August" },
  { label: "TERM 3", period: "September – November" },
  { label: "HOLIDAY TUITION", period: "December &amp; April breaks" },
];

export default function Admissions() {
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
            Admissions
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-6xl font-bold leading-tight mb-6"
          >
            Join the{" "}
            <span className="italic text-accent">Aspire family</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 leading-relaxed"
          >
            Admission is open year-round for primary, secondary, exam candidates
            and adult learners. Begin your journey in four simple steps.
          </motion.p>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
              >
                <Card
                  className="h-full border border-border/60 shadow-sm hover:shadow-md transition-shadow"
                  data-testid={`card-step-${idx}`}
                >
                  <CardContent className="p-8 flex flex-col gap-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-3xl font-bold text-primary/20 font-serif">
                        {step.num}
                      </span>
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                        {step.icon}
                      </div>
                    </div>
                    <h3
                      className="font-serif text-xl font-bold text-foreground"
                      dangerouslySetInnerHTML={{ __html: step.title }}
                    />
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements & Term Dates */}
      <section className="py-24 bg-muted/50 border-y border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Requirements */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <span className="text-secondary font-bold tracking-widest uppercase text-sm block mb-3">
                  Admission Requirements
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                  What to bring
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Please prepare the following documents to complete your
                  learner&apos;s enrollment.
                </p>
              </div>
              <ul className="space-y-3">
                {requirements.map((req, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 bg-white border border-border/50 rounded-xl px-5 py-4 shadow-sm"
                    data-testid={`item-requirement-${i}`}
                  >
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{req}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Term Dates */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              <div className="bg-primary rounded-3xl p-10 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:3rem_3rem]" />
                <div className="relative z-10 space-y-8">
                  <div>
                    <h2 className="font-serif text-2xl font-bold mb-3">
                      Term dates &amp; intake
                    </h2>
                    <p className="text-white/70 text-sm leading-relaxed">
                      Aspire runs a flexible, rolling intake. Learners may join
                      at any point during the term — programs are personalized
                      from day one.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {terms.map((term, i) => (
                      <div
                        key={i}
                        className="bg-white/10 border border-white/10 rounded-2xl p-5 backdrop-blur-sm"
                        data-testid={`card-term-${i}`}
                      >
                        <div className="text-xs font-bold tracking-widest uppercase text-white/60 mb-1">
                          {term.label}
                        </div>
                        <div
                          className="font-semibold text-white"
                          dangerouslySetInnerHTML={{ __html: term.period }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="text-center">
              <span className="text-secondary font-bold tracking-widest uppercase text-sm block mb-3">
                Get started
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                Submit your application
              </h2>
              <p className="mt-4 text-muted-foreground">
                Fill in the form below and we will get back to you within 24
                hours to schedule your free assessment.
              </p>
            </div>

            <Card className="shadow-lg border border-border/60">
              <CardContent className="p-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="parent-name">Parent / Guardian Name</Label>
                    <Input
                      id="parent-name"
                      placeholder="Full name"
                      data-testid="input-parent-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="learner-name">Learner&apos;s Name</Label>
                    <Input
                      id="learner-name"
                      placeholder="Full name"
                      data-testid="input-learner-name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="e.g. 0712 345 678"
                      data-testid="input-phone"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="grade">Current Grade / Level</Label>
                    <Input
                      id="grade"
                      placeholder="e.g. Grade 7, Form 3, Adult"
                      data-testid="input-grade"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="program">Program of Interest</Label>
                    <select
                      id="program"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      data-testid="select-program"
                    >
                      <option value="">Select a program</option>
                      <option value="homeschooling">Homeschooling</option>
                      <option value="tuition">Tuition in Core Subjects</option>
                      <option value="remedial">Remedial &amp; Catch-up</option>
                      <option value="exam">Exam Preparation</option>
                      <option value="holiday">Holiday Programme</option>
                      <option value="adult">Adult Learning</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">
                    Additional information (optional)
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your learner's needs, any challenges they face, or questions you have..."
                    rows={4}
                    data-testid="textarea-message"
                  />
                </div>

                <Button
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-white rounded-full h-12 font-semibold text-base"
                  data-testid="button-submit-application"
                >
                  Submit Application <ArrowRight className="ml-2 w-5 h-5" />
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Prefer to reach us directly?{" "}
                  <Link
                    href="/contact"
                    className="text-primary font-medium hover:underline"
                  >
                    Contact us
                  </Link>{" "}
                  or call 0743 762 521.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
