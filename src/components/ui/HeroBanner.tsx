"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HeroBannerProps {
  title: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt?: string;
  className?: string;
}

export function HeroBanner({
  title,
  subtitle,
  imageSrc,
  imageAlt = "Banner Image",
  className,
}: HeroBannerProps) {
  return (
    <section className={cn("relative w-full pt-32 pb-16 min-h-[300px] md:min-h-[40vh] flex flex-col items-center justify-center overflow-hidden bg-slate-950", className)}>
      {/* Blurred background layer using the same image to fill empty space */}
      <div className="absolute inset-0 z-0">
        <Image 
          src={imageSrc} 
          alt="" 
          fill 
          className="object-cover blur-xl opacity-50 scale-110" 
          priority 
        />
      </div>

      {/* Actual uncropped image layer */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <Image 
          src={imageSrc} 
          alt={imageAlt} 
          fill 
          className="object-contain" 
          priority 
        />
      </div>

      {/* Dark overlay to ensure text readability */}
      <div className="absolute inset-0 z-10 bg-slate-950/60" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.1 }} 
            className="text-lg md:text-xl text-slate-100 max-w-2xl mx-auto drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-medium"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
