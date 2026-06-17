"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Activities", href: "/activities" },
  { name: "Gallery", href: "/gallery" },
  { name: "Students Feedback", href: "/students-feedback" },
  { name: "Results", href: "/results" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-500",
          isScrolled
            ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.08)] border-b border-white/40 dark:border-slate-800/60 py-2"
            : "bg-white/60 dark:bg-slate-900/60 backdrop-blur-lg py-4"
        )}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">

          {/* ── Brand ── */}
          <Link
            href="/"
            className="flex items-center gap-3 relative z-10 group"
            onClick={() => setMobileMenuOpen(false)}
          >
            {/* Logo container with glow ring */}
            <div className="relative w-10 h-10 md:w-11 md:h-11 overflow-hidden rounded-xl bg-white shadow-md border border-slate-200 dark:border-slate-700 p-1
                            group-hover:shadow-primary/30 group-hover:shadow-lg group-hover:scale-105 transition-all duration-300">
              <Image
                src="/images/logo/logo.png"
                alt="Pankaj Tutorials Logo"
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Brand name */}
            <div className="flex flex-col leading-none">
              <span className="font-black text-lg md:text-xl text-slate-900 dark:text-white tracking-tight
                               relative inline-block">
                Pankaj
                {/* Highlight underline */}
                <span className="absolute -bottom-0.5 left-0 w-full h-[2.5px] bg-gradient-to-r from-primary to-blue-400 rounded-full" />
              </span>
              <span className="font-extrabold text-base md:text-lg bg-clip-text text-transparent
                               bg-gradient-to-r from-primary to-blue-500 tracking-tight">
                Tutorials
              </span>
            </div>
          </Link>

          {/* ── Desktop Nav ── */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "relative px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200",
                    isActive
                      ? "text-primary bg-primary/8 dark:bg-primary/15"
                      : "text-slate-600 dark:text-slate-300 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800/70"
                  )}
                >
                  {link.name}
                  {/* Active indicator dot */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ── Desktop CTAs ── */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/contact-us" tabIndex={-1}>
              <Button
                variant="ghost"
                className="font-semibold text-primary hover:bg-primary/10 hover:text-primary border border-primary/30 hover:border-primary/60 transition-all duration-200 rounded-xl"
              >
                Contact Us
              </Button>
            </Link>
            <Link href="/admission" tabIndex={-1}>
              <Button
                className="font-bold shadow-md shadow-secondary/30 hover:shadow-lg hover:shadow-secondary/40
                           bg-gradient-to-r from-secondary to-amber-400 text-secondary-foreground
                           hover:from-amber-400 hover:to-secondary transition-all duration-300 rounded-xl
                           flex items-center gap-1.5"
              >
                <GraduationCap size={16} />
                Apply Now
              </Button>
            </Link>
          </div>

          {/* ── Mobile Toggle ── */}
          <button
            className={cn(
              "lg:hidden p-2 rounded-xl transition-all duration-200",
              mobileMenuOpen
                ? "bg-primary/10 text-primary"
                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            )}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X size={22} />
                </motion.span>
              ) : (
                <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Menu size={22} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden fixed top-[80px] left-0 right-0 z-40 mx-3 mt-2"
          >
            <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/60 dark:border-slate-800/60 overflow-hidden">
              {/* Nav links */}
              <div className="px-3 py-3 flex flex-col gap-0.5">
                {NAV_LINKS.map((link, i) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200",
                          isActive
                            ? "bg-primary/10 text-primary"
                            : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-primary"
                        )}
                      >
                        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />}
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* CTAs */}
              <div className="border-t border-slate-100 dark:border-slate-800 px-4 py-4 flex flex-col gap-3">
                <Link href="/contact-us" onClick={() => setMobileMenuOpen(false)} tabIndex={-1}>
                  <Button
                    variant="ghost"
                    className="w-full justify-center font-semibold text-primary border border-primary/30 hover:bg-primary/10 rounded-xl"
                  >
                    Contact Us
                  </Button>
                </Link>
                <Link href="/admission" onClick={() => setMobileMenuOpen(false)} tabIndex={-1}>
                  <Button
                    className="w-full justify-center font-bold bg-gradient-to-r from-secondary to-amber-400 text-secondary-foreground rounded-xl shadow-md shadow-secondary/20"
                  >
                    <GraduationCap size={16} className="mr-1.5" />
                    Apply Now
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
