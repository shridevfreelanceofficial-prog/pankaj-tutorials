"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HeroBanner } from "@/components/ui/HeroBanner";

const group1Images = [
  "/images/results/hsc_toppers_2025.png",
  "/images/results/icse_toppers_2024.png",
  "/images/results/ssc_toppers_2024.png",
];

const group2Images = [
  "/images/results/icse_topper.png",
  "/images/results/ssc_topper.png",
  "/images/results/r3.png",
];

const group3Images = [
  "/images/results/r1.png",
  "/images/results/r2.png",
  "/images/results/r4.png",
];

export default function ResultsPage() {
  return (
    <div className="flex flex-col w-full overflow-hidden bg-slate-50 dark:bg-slate-950">
      <HeroBanner
        title="Our Results"
        subtitle="A testament to our students' hard work and our faculty's dedication."
        imageSrc="/images/results/hsc_toppers_2025.png"
        imageAlt="Our Results"
      />

      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">

        {/* Group 1: Board Topper Groups */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4">
            Board Toppers
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            Celebrating Our Champions
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {group1Images.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="relative rounded-3xl overflow-hidden shadow-xl group aspect-[16/9] bg-slate-100 dark:bg-slate-800"
            >
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full bg-primary/20 blur-2xl z-0" />
              <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-secondary/20 blur-xl z-0" />

              <Image
                src={src}
                alt={`Group Achievers ${idx + 1}`}
                fill
                className="object-contain p-3 group-hover:scale-105 transition-transform duration-700 z-10 relative"
              />
              <div className="absolute inset-0 ring-0 group-hover:ring-2 ring-primary/50 rounded-3xl transition-all duration-300 z-30 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Group 2: Individual Toppers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-amber-700 dark:text-secondary text-sm font-bold mb-4">
            Star Achievers
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            Top Individual Performers
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-24">
          {group2Images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 3) * 0.1, duration: 0.5 }}
            >
              <div className="relative w-full aspect-[3/4] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-slate-100 to-blue-50 dark:from-slate-800 dark:to-slate-900 group rounded-3xl">
                <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-primary/15 -translate-y-1/2 translate-x-1/2 blur-2xl" />
                <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-secondary/25 translate-y-1/2 -translate-x-1/2 blur-xl" />

                <Image
                  src={src}
                  alt={`Top Achiever ${index + 1}`}
                  fill
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-700 z-10"
                />

                <div className="absolute inset-0 ring-0 group-hover:ring-2 ring-primary/50 rounded-3xl transition-all duration-300 z-20 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Group 3: More Toppers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-sm font-bold mb-4">
            Outstanding Results
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            More of Our Bright Stars
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {group3Images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 3) * 0.1, duration: 0.5 }}
            >
              <div className="relative w-full aspect-[3/4] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-slate-100 to-indigo-50 dark:from-slate-800 dark:to-slate-900 group rounded-3xl">
                <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-blue-500/15 -translate-y-1/2 translate-x-1/2 blur-2xl" />
                <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-purple-500/15 translate-y-1/2 -translate-x-1/2 blur-xl" />

                <Image
                  src={src}
                  alt={`Bright Star ${index + 1}`}
                  fill
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-700 z-10"
                />

                <div className="absolute inset-0 ring-0 group-hover:ring-2 ring-blue-500/50 rounded-3xl transition-all duration-300 z-20 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
