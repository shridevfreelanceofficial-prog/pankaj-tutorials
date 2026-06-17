"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowLeft, ChevronRight } from "lucide-react";
import { activities } from "@/data/activities";

interface Activity {
  slug: string;
  title: string;
  focus: string[];
  images: string[];
  description: string;
  coverImage: string;
}

export default function ActivityPageClient({ activity }: { activity: Activity }) {
  const otherActivities = activities.filter((a) => a.slug !== activity.slug).slice(0, 3);

  return (
    <div className="flex flex-col w-full overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Hero Banner */}
      <section className="relative w-full pt-28 pb-10 min-h-[320px] md:min-h-[420px] flex flex-col items-center justify-end overflow-hidden bg-slate-950">
        {/* Blurred background fill */}
        <div className="absolute inset-0 z-0">
          <Image
            src={activity.coverImage}
            alt=""
            fill
            className="object-cover blur-xl opacity-40 scale-110"
            priority
          />
        </div>
        {/* Uncropped image */}
        <div className="absolute inset-0 z-0 flex items-center justify-center">
          <Image
            src={activity.coverImage}
            alt={activity.title}
            fill
            className="object-contain"
            priority
          />
        </div>
        {/* Gradient overlay for text area */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />

        <div className="relative z-20 w-full container mx-auto px-4 md:px-6 pb-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-slate-300 mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={16} className="text-slate-500" />
            <Link href="/activities" className="hover:text-white transition-colors">Activities</Link>
            <ChevronRight size={16} className="text-slate-500" />
            <span className="text-white font-medium">{activity.title}</span>
          </nav>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]"
          >
            {activity.title}
          </motion.h1>
          <div className="flex flex-wrap gap-2">
            {activity.focus.map((f) => (
              <span key={f} className="flex items-center gap-1 text-xs font-semibold bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full border border-white/20">
                <CheckCircle2 size={12} /> {f}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        {/* Description */}
        <div className="max-w-3xl mb-16">
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
            {activity.description}
          </p>
        </div>

        {/* Photo Gallery */}
        {activity.images.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-8">
              Photo Gallery
            </h2>
            <div className={`grid gap-4 ${
              activity.images.length === 1
                ? "grid-cols-1 max-w-2xl"
                : activity.images.length === 2
                ? "grid-cols-1 md:grid-cols-2"
                : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            }`}>
              {activity.images.map((img, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative rounded-2xl overflow-hidden shadow-lg group bg-slate-100 dark:bg-slate-800 ${
                    idx === 0 && activity.images.length >= 3 ? "md:col-span-2 lg:col-span-1 aspect-video" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${activity.title} - Photo ${idx + 1}`}
                    fill
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pt-8 border-t border-slate-200 dark:border-slate-800">
          <Link href="/activities" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <ArrowLeft size={16} /> Back to Activities
          </Link>
        </div>

        {/* Related Activities */}
        {otherActivities.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-8">
              Other Activities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherActivities.map((related) => (
                <Link key={related.slug} href={`/activities/${related.slug}`} className="group block">
                  <div className="relative rounded-xl overflow-hidden shadow-md aspect-[4/3] mb-3 bg-slate-100 dark:bg-slate-800">
                    <Image
                      src={related.coverImage}
                      alt={related.title}
                      fill
                      className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors"></div>
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                    {related.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
