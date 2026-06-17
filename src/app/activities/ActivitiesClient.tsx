"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { activities } from "@/data/activities";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { HeroBanner } from "@/components/ui/HeroBanner";

export default function ActivitiesClient() {
  return (
    <div className="flex flex-col w-full overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Page Header */}
      <HeroBanner 
        title="Our Activities"
        subtitle="Beyond academics — we believe in all-round development through enriching activities."
        imageSrc="/images/Activities/turf_champions/2024-1.png"
        imageAlt="Our Activities"
      />

      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, index) => (
            <motion.div key={activity.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
              <Link href={`/activities/${activity.slug}`} className="group block h-full">
                <Card className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-900 h-full">
                  <CardContent className="p-0 flex flex-col h-full">
                    <div className="relative w-full aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center p-2">
                      <Image src={activity.coverImage} alt={activity.title} fill className="object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary transition-colors">{activity.title}</h2>
                      <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 flex-1">{activity.description}</p>
                      <ul className="flex flex-wrap gap-2 mb-4">
                        {activity.focus.map((f) => (
                          <li key={f} className="flex items-center gap-1 text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                            <CheckCircle2 size={12} /> {f}
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center text-sm font-semibold text-primary gap-1 group-hover:gap-3 transition-all">
                        Explore Activity <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
