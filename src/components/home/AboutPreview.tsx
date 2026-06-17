"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Target, Brain, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPreview() {
  return (
    <section className="py-24 relative overflow-hidden bg-white dark:bg-slate-950">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 dark:bg-slate-900/50 -skew-x-12 origin-top transform translate-x-20 z-0"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 text-sm font-bold tracking-wide mb-6">
              Welcome to Pankaj Tutorials
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
              Building Strong Foundations for a <span className="text-gradient">Brighter Future</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              For over a decade, Pankaj Tutorials has been a trusted name in education in Navi Mumbai. We believe that true education goes beyond just scoring marks—it's about building a strong conceptual foundation and nurturing curiosity.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              Our expert faculty provides personalized attention to ensure that every student reaches their full academic potential in SSC, HSC, ICSE, and CBSE board examinations.
            </p>
            
            <Link href="/about-us">
              <Button size="lg" className="h-14 px-8 rounded-full shadow-lg hover:shadow-xl transition-all">
                Discover Our Story <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 z-10">
              <Image 
                src="/images/aboutus/classphoto_from3angle.png" 
                alt="Classroom at Pankaj Tutorials" 
                fill 
                className="object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
            
            {/* Floating Info Cards */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-8 -left-8 glass-card p-4 rounded-2xl z-20 flex items-center gap-4 w-64"
            >
              <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-full text-blue-600 dark:text-blue-300">
                <Brain className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Conceptual</h4>
                <p className="text-xs text-slate-500">Learning First</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="absolute -top-8 -right-8 glass-card p-4 rounded-2xl z-20 flex items-center gap-4 w-64"
            >
              <div className="bg-emerald-100 dark:bg-emerald-900/50 p-3 rounded-full text-emerald-600 dark:text-emerald-300">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Continuous</h4>
                <p className="text-xs text-slate-500">Growth Tracking</p>
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
