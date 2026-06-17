"use client";

import { motion } from "framer-motion";
import { GraduationCap, PenTool, Trophy, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const indicators = [
  {
    icon: GraduationCap,
    title: "Experienced Faculty",
    description: "Learn from highly qualified and dedicated teachers who are experts in their subjects.",
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400"
  },
  {
    icon: PenTool,
    title: "Regular Class Tests",
    description: "Continuous evaluation through weekly tests to track progress and improve performance.",
    color: "bg-purple-100 text-purple-600 dark:bg-purple-900/50 dark:text-purple-400"
  },
  {
    icon: Trophy,
    title: "Excellent Results",
    description: "Consistent track record of producing toppers and high achievers in board exams.",
    color: "bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400"
  },
  {
    icon: Users,
    title: "Student Development",
    description: "Focus on holistic growth, communication skills, and overall personality development.",
    color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function TrustIndicators() {
  return (
    <section className="py-20 bg-white dark:bg-slate-950 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Why Choose Pankaj Tutorials?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            We provide an environment that nurtures talent and ensures academic success.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {indicators.map((item, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-slate-50 dark:bg-slate-900 h-full">
                <CardContent className="p-8 flex flex-col items-center text-center">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${item.color}`}>
                    <item.icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
