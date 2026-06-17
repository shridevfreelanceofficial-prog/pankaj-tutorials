"use client";

import { motion } from "framer-motion";
import { BookOpen, Users, Trophy, LayoutDashboard, Clock, BadgeCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: <Users className="w-8 h-8 text-blue-500" />,
    title: "Expert Faculty",
    description: "Highly qualified and experienced teachers dedicated to simplifying complex concepts.",
  },
  {
    icon: <LayoutDashboard className="w-8 h-8 text-indigo-500" />,
    title: "Small Batch Size",
    description: "Limited students per batch ensuring personalized attention and better interaction.",
  },
  {
    icon: <BookOpen className="w-8 h-8 text-emerald-500" />,
    title: "Comprehensive Material",
    description: "Well-structured study notes, question banks, and revision guides provided.",
  },
  {
    icon: <Clock className="w-8 h-8 text-orange-500" />,
    title: "Regular Assessments",
    description: "Weekly chapter-wise tests and preliminary exams to track and boost performance.",
  },
  {
    icon: <Trophy className="w-8 h-8 text-yellow-500" />,
    title: "Proven Track Record",
    description: "Consistent history of producing board toppers in Nerul, Navi Mumbai.",
  },
  {
    icon: <BadgeCheck className="w-8 h-8 text-cyan-500" />,
    title: "Holistic Development",
    description: "Focus on mental well-being, motivation, and stress management during exams.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 relative bg-slate-50 dark:bg-slate-900 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-100/40 via-transparent to-transparent dark:from-blue-900/10" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
              Why Choose <span className="text-gradient">Pankaj Tutorials?</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              We don't just teach; we mentor. Discover what makes us the preferred choice for thousands of students and parents.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-950 group">
                <CardContent className="p-8 flex flex-col items-start">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 group-hover:scale-110 transition-transform duration-300 mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
