"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Trophy, Activity, Camera, MessageSquare, Star, Quote } from "lucide-react";
import { activities } from "@/data/activities";

// ── DATA ────────────────────────────────────────────────────────────────────

const previewResults = [
  "/images/results/hsc_toppers_2025.png",
  "/images/results/icse_toppers_2024.png",
  "/images/results/ssc_toppers_2024.png",
];

const previewActivities = activities.slice(0, 3);

const previewGallery = [
  "/images/class_photos/c1.png",
  "/images/class_photos/c2.png",
  "/images/class_photos/c3.png",
];

const previewFeedback = [
  {
    name: "Manya Ratti",
    grade: "HSC Science",
    percentage: "94.6%",
    image: "/images/students_feedback/manya_ratti.png",
    feedback:
      "Pankaj Tutorials changed the way I approach studying. The teachers here don't just teach — they mentor. Regular tests kept me prepared and the personalized attention helped me identify and work on my weak areas.",
    stars: 5,
  },
  {
    name: "Rahul Verma",
    grade: "SSC",
    percentage: "91.2%",
    image: "/images/students_feedback/manya_ratti.png",
    feedback:
      "The class test culture at Pankaj Tutorials is amazing. I was nervous about boards, but the continuous practice made me confident. The faculty is incredibly supportive and always available for doubts.",
    stars: 5,
  },
];

// ── SHARED SECTION HEADER ─────────────────────────────────────────────────

function SectionHeader({
  badge,
  badgeColor,
  title,
  subtitle,
  viewMoreHref,
  viewMoreLabel,
}: {
  badge: string;
  badgeColor: string;
  title: React.ReactNode;
  subtitle?: string;
  viewMoreHref: string;
  viewMoreLabel: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-3 ${badgeColor}`}>
          {badge}
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-base">{subtitle}</p>
        )}
      </motion.div>
      <Link
        href={viewMoreHref}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-primary/30 text-primary font-semibold text-sm hover:bg-primary hover:text-white hover:border-primary transition-all duration-200 shrink-0"
      >
        {viewMoreLabel} <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

// ── MAIN COMPONENT ────────────────────────────────────────────────────────

export default function HomePreviews() {
  return (
    <div className="bg-white dark:bg-slate-950">

      {/* ── RESULTS PREVIEW ─────────────────────────────────────────────── */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            badge="🏆 Our Results"
            badgeColor="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
            title={<>Board Toppers & <span className="text-gradient">Achievers</span></>}
            subtitle="Consistent excellence in SSC, HSC, ICSE & CBSE board exams."
            viewMoreHref="/results"
            viewMoreLabel="View All Results"
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {previewResults.map((src, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="relative rounded-2xl overflow-hidden shadow-lg group bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 aspect-[4/3]"
              >
                <Image
                  src={src}
                  alt={`Result ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 ring-0 group-hover:ring-2 ring-primary/40 rounded-2xl transition-all duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACTIVITIES PREVIEW ──────────────────────────────────────────── */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            badge="🎭 Activities"
            badgeColor="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
            title={<>Beyond the <span className="text-gradient">Classroom</span></>}
            subtitle="We celebrate every dimension of student life."
            viewMoreHref="/activities"
            viewMoreLabel="View All Activities"
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {previewActivities.map((activity, idx) => (
              <motion.div
                key={activity.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
              >
                <Link href={`/activities/${activity.slug}`} className="group block rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-video">
                    <Image
                      src={activity.coverImage}
                      alt={activity.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors">
                      {activity.title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2">
                      {activity.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ─────────────────────────────────────────────── */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            badge="📷 Gallery"
            badgeColor="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
            title={<>Moments from Our <span className="text-gradient">Campus</span></>}
            subtitle="A glimpse into the vibrant life at Pankaj Tutorials."
            viewMoreHref="/gallery"
            viewMoreLabel="View Full Gallery"
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {previewGallery.map((src, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="relative rounded-2xl overflow-hidden shadow-lg group aspect-[4/3] bg-slate-200 dark:bg-slate-800"
              >
                <Image
                  src={src}
                  alt={`Gallery Photo ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEEDBACK PREVIEW ────────────────────────────────────────────── */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            badge="💬 Student Feedback"
            badgeColor="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
            title={<>What Our <span className="text-gradient">Students Say</span></>}
            subtitle="Real stories from students who achieved their dreams with us."
            viewMoreHref="/students-feedback"
            viewMoreLabel="Read All Stories"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {previewFeedback.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.5 }}
                className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 shadow-lg border border-slate-100 dark:border-slate-800 flex flex-col gap-5"
              >
                <Quote className="w-8 h-8 text-primary/20" />
                <p className="text-slate-700 dark:text-slate-300 italic leading-relaxed text-base flex-1">
                  &ldquo;{t.feedback}&rdquo;
                </p>
                <div className="flex gap-1">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="flex items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 bg-slate-200">
                    <Image src={t.image} alt={t.name} fill sizes="48px" className="object-cover object-top" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">{t.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{t.grade} &bull; {t.percentage}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
