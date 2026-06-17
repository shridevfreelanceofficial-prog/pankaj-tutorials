"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroBanner } from "@/components/ui/HeroBanner";

// All gallery items
const galleryItems = [
  // Classroom Photos
  { src: "/images/class_photos/c1.png", category: "Classroom", alt: "Classroom photo 1" },
  { src: "/images/class_photos/c2.png", category: "Classroom", alt: "Classroom photo 2" },
  { src: "/images/class_photos/c3.png", category: "Classroom", alt: "Classroom photo 3" },
  { src: "/images/class_photos/c4.png", category: "Classroom", alt: "Classroom photo 4" },
  // Independence Day
  { src: "/images/Activities/independanceday_celebration/ic1.png", category: "Events", alt: "Independence Day celebration 1" },
  { src: "/images/Activities/independanceday_celebration/ic2.png", category: "Events", alt: "Independence Day celebration 2" },
  { src: "/images/Activities/independanceday_celebration/ic3.png", category: "Events", alt: "Independence Day celebration 3" },
  // Tree Plantation
  { src: "/images/Activities/treeplantation/t1.png", category: "Events", alt: "Tree plantation drive 1" },
  { src: "/images/Activities/treeplantation/t2.png", category: "Events", alt: "Tree plantation drive 2" },
  { src: "/images/Activities/treeplantation/t3.png", category: "Events", alt: "Tree plantation drive 3" },
  // Turf Champions
  { src: "/images/Activities/turf_champions/2023.png", category: "Sports", alt: "Turf Champions 2023" },
  { src: "/images/Activities/turf_champions/2024-1.png", category: "Sports", alt: "Turf Champions 2024" },
  { src: "/images/Activities/turf_champions/2024-2.png", category: "Sports", alt: "Turf Champions 2024" },
  { src: "/images/Activities/turf_champions/2024-3.png", category: "Sports", alt: "Turf Champions 2024" },
  { src: "/images/Activities/turf_champions/trophies_and-awards.png", category: "Sports", alt: "Trophies and Awards" },
  { src: "/images/Activities/turf_champions/trophies_and-awards2.png", category: "Sports", alt: "Trophies and Awards 2" },
  // Wet N Joy
  { src: "/images/Activities/wetnjoy/w1.png", category: "Trips", alt: "Wet N Joy 1" },
  { src: "/images/Activities/wetnjoy/w2.png", category: "Trips", alt: "Wet N Joy 2" },
  { src: "/images/Activities/wetnjoy/w3.png", category: "Trips", alt: "Wet N Joy 3" },
  // Comedy Show
  { src: "/images/Activities/comedy_show/comedy_show.png", category: "Events", alt: "Comedy Show" },
  // PTM
  { src: "/images/Activities/ptm/ptm1.png", category: "Events", alt: "Parent Teacher Meeting" },
];

const categories = ["All", "Classroom", "Events", "Sports", "Trips"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const prev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  const next = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  return (
    <div className="flex flex-col w-full overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Page Header */}
      <HeroBanner 
        title="Gallery"
        subtitle="Moments of learning, laughter, and life at Pankaj Tutorials."
        imageSrc="/images/class_photos/c4.png"
        imageAlt="Gallery"
      />

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "default" : "outline"}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-6 transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "border-slate-300 text-slate-600 dark:text-slate-300 hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4"
        >
          <AnimatePresence>
            {filtered.map((item, index) => (
              <motion.div
                key={item.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="break-inside-avoid rounded-xl overflow-hidden shadow-md cursor-zoom-in group relative bg-slate-100 dark:bg-slate-800"
                onClick={() => openLightbox(index)}
              >
                <div className="relative w-full" style={{ paddingBottom: `${60 + (index % 3) * 20}%` }}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                    <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity scale-0 group-hover:scale-100 w-10 h-10" />
                  </div>
                  <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-sm text-white text-xs font-semibold px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.category}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-slate-500 dark:text-slate-400">
            <p className="text-lg">No photos in this category yet.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-6 right-6 text-white/80 hover:text-white z-10 bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>
            <button
              className="absolute left-4 md:left-6 text-white/80 hover:text-white z-10 bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous photo"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              className="absolute right-4 md:right-6 text-white/80 hover:text-white z-10 bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all"
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next photo"
            >
              <ChevronRight size={28} />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-5xl max-h-[85vh] w-full h-full mx-8"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].alt}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </motion.div>
            <div className="absolute bottom-6 text-white/60 text-sm">
              {lightboxIndex + 1} / {filtered.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
