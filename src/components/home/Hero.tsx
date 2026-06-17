"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, GraduationCap, Users, Trophy } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative w-full min-h-screen flex items-center overflow-hidden bg-slate-950">
      {/* Background animated blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-600/30 blur-[120px] mix-blend-screen animate-blob" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-indigo-500/20 blur-[100px] mix-blend-screen animate-blob animate-delay-2000" />
        <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[50%] rounded-full bg-cyan-500/20 blur-[120px] mix-blend-screen animate-blob animate-delay-4000" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start gap-6 max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-400/10 backdrop-blur-md border border-cyan-400/30 text-cyan-300 font-semibold text-sm shadow-[0_0_15px_rgba(34,211,238,0.2)]">
              <Sparkles className="w-4 h-4" />
              <span>Admissions Open for 2025-26</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] tracking-tight drop-shadow-2xl">
              Empowering Students to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400">
                Achieve Academic Excellence
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
              Providing quality education, expert guidance, regular assessments, and holistic development to help students reach their full potential.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2 w-full sm:w-auto">
              <Link href="/admission" tabIndex={-1}>
                <Button
                  size="lg"
                  className="text-base h-14 px-8 rounded-full shadow-[0_0_30px_-5px_rgba(59,130,246,0.6)] hover:shadow-[0_0_40px_0px_rgba(59,130,246,0.8)] bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 border-none transition-all hover:-translate-y-1 text-white w-full sm:w-auto"
                >
                  Apply for Admission <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/contact-us" tabIndex={-1}>
                <Button
                  size="lg"
                  variant="ghost"
                  className="text-base h-14 px-8 rounded-full border border-white/30 !bg-transparent !text-white hover:!bg-white/10 hover:!text-white backdrop-blur-md transition-all w-full sm:w-auto"
                >
                  Contact Us
                </Button>
              </Link>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 mt-2 border-t border-white/10 w-full">
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2"><Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400" /> 100%</span>
                <span className="text-xs sm:text-sm text-slate-400 font-medium">Passing Rate</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2"><Users className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" /> 15+</span>
                <span className="text-xs sm:text-sm text-slate-400 font-medium">Expert Faculty</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2"><GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-400" /> Top</span>
                <span className="text-xs sm:text-sm text-slate-400 font-medium">Board Results</span>
              </div>
            </div>
          </motion.div>

          {/* Right Content / Image Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative w-full"
          >
            {/* Blurred background fill so no letterboxing */}
            <div className="absolute inset-0 rounded-[2rem] overflow-hidden z-0">
              <Image
                src="/images/hero/h1.png"
                alt=""
                fill
                className="object-cover blur-lg opacity-50 scale-110"
                priority
              />
            </div>

            {/* Actual uncropped image */}
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 z-10 bg-slate-900/60">
              <Image
                src="/images/hero/h1.png"
                alt="Students at Pankaj Tutorials"
                width={800}
                height={600}
                className="w-full h-auto object-contain hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />

              {/* Floating Badge */}
              <div className="absolute bottom-4 left-4 sm:bottom-8 sm:left-8 glass p-3 sm:p-4 rounded-2xl border-white/20 shadow-xl flex items-center gap-3 sm:gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shrink-0">
                  <Trophy className="text-white w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm sm:text-base">Outstanding Results</p>
                  <p className="text-slate-300 text-xs sm:text-sm">SSC, HSC, ICSE & CBSE</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
