"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 z-50 flex flex-col gap-3 transition-all duration-500 transform",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0 pointer-events-none"
      )}
    >
      <a
        href="https://wa.me/919819713137"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl transition-all hover:scale-110"
        aria-label="WhatsApp"
      >
        <MessageCircle size={24} />
        <span className="absolute right-full mr-4 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          WhatsApp Us
        </span>
      </a>
      
      <a
        href="tel:09819713137"
        className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white shadow-lg hover:shadow-xl transition-all hover:scale-110"
        aria-label="Call Now"
      >
        <Phone size={22} />
        <span className="absolute right-full mr-4 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Call Now
        </span>
      </a>

      <Link
        href="/admission"
        className="group relative hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-secondary text-secondary-foreground shadow-lg hover:shadow-xl transition-all hover:scale-110 overflow-hidden"
        aria-label="Apply for Admission"
      >
        <ArrowRight size={24} className="group-hover:translate-x-12 transition-transform duration-300 absolute" />
        <span className="font-bold text-sm -translate-x-12 group-hover:translate-x-0 transition-transform duration-300">
          Apply
        </span>
        <span className="absolute right-full mr-4 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Apply for Admission
        </span>
      </Link>
    </div>
  );
}
