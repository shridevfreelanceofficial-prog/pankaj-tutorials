"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Target, Brain, TrendingUp, Heart } from "lucide-react";
import { HeroBanner } from "@/components/ui/HeroBanner";

const focuses = [
  { icon: Brain, title: "Conceptual Learning", description: "Moving beyond rote memorization to build strong foundational understanding." },
  { icon: Target, title: "Academic Excellence", description: "Rigorous curriculum designed to achieve top scores in board examinations." },
  { icon: Heart, title: "Personalized Guidance", description: "Individual attention to address specific strengths and areas of improvement." },
  { icon: TrendingUp, title: "Consistent Improvement", description: "Continuous tracking and mentoring to ensure upward academic trajectory." },
];

const highlights = [
  "Experienced faculty with proven track records",
  "Small batch sizes for individual attention",
  "Regular assessments and mock examinations",
  "Frequent parent-teacher interactions",
  "Activity-based learning to make education engaging",
];

export default function AboutUsPage() {
  return (
    <div className="flex flex-col w-full overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Banner */}
      <HeroBanner 
        title="About Us"
        subtitle="A legacy of trust, excellence, and holistic student development."
        imageSrc="/images/aboutus/banner.png"
        imageAlt="About Pankaj Tutorials"
      />

      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        {/* Our Story & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
            <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">Our Philosophy</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
              Dedicated to Building Confidence & Character
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              At Pankaj Tutorials, we believe that education is more than just scoring marks. It&apos;s about building a strong conceptual foundation, nurturing curiosity, and instilling the confidence needed to face future challenges.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              For over a decade, we have been a trusted educational institute, committed to transforming students into high achievers through our proven methodology of rigorous practice, expert mentoring, and continuous evaluation.
            </p>
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Key Highlights</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
            <div className="absolute inset-0 bg-secondary/20 rounded-3xl transform rotate-3 scale-105 -z-10" />
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20 aspect-[4/3]">
              <Image src="/images/aboutus/classphoto_from3angle.png" alt="Classroom Environment at Pankaj Tutorials" fill className="object-cover" />
            </div>
          </motion.div>
        </div>

        {/* Core Focus Areas */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Our Core Focus</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            The pillars that support our educational framework and ensure student success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {focuses.map((focus, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
              <Card className="h-full border-none shadow-lg bg-white dark:bg-slate-900 hover:shadow-xl transition-shadow group">
                <CardContent className="p-8 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:bg-primary group-hover:text-white text-primary">
                    <focus.icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{focus.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{focus.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
