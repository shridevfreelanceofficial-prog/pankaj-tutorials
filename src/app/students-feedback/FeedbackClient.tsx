"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { HeroBanner } from "@/components/ui/HeroBanner";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Manya Ratti",
    grade: "HSC Science",
    percentage: "94.6%",
    image: "/images/students_feedback/manya_ratti.png",
    feedback:
      "Pankaj Tutorials changed the way I approach studying. The teachers here don't just teach — they mentor. Regular tests kept me prepared and the personalized attention helped me identify and work on my weak areas. I wouldn't have achieved these marks without their guidance!",
    stars: 5,
  },
  {
    name: "Rahul Verma",
    grade: "SSC",
    percentage: "91.2%",
    image: "/images/students_feedback/manya_ratti.png",
    feedback:
      "The class test culture at Pankaj Tutorials is amazing. I was nervous about boards, but the continuous practice made me confident. The faculty is incredibly supportive and always available for doubts. Best decision of my life!",
    stars: 5,
  },
  {
    name: "Priya Desai",
    grade: "ICSE",
    percentage: "95.8%",
    image: "/images/students_feedback/manya_ratti.png",
    feedback:
      "Small batch sizes meant every student got individual attention. My confidence grew tremendously. The activities beyond academics also helped me develop as a person. I highly recommend Pankaj Tutorials to every aspiring student.",
    stars: 5,
  },
  {
    name: "Arjun Mehta",
    grade: "HSC Commerce",
    percentage: "89.4%",
    image: "/images/students_feedback/manya_ratti.png",
    feedback:
      "I struggled with accounts before joining. Within a few months, it became my strongest subject. The teaching methodology is conceptual and engaging. The parent-teacher meetings helped my parents stay informed and involved.",
    stars: 5,
  },
];

export default function StudentsFeedbackPage() {
  return (
    <div className="flex flex-col w-full overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Page Header */}
      <HeroBanner 
        title="Students Speak"
        subtitle="Real feedback from students who've achieved their dreams with us."
        imageSrc="/images/students_feedback/manya_ratti.png"
        imageAlt="Students Feedback"
      />

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        {/* Featured Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative aspect-square lg:aspect-auto min-h-[350px]">
                <Image
                  src="/images/students_feedback/manya_ratti.png"
                  alt="Manya Ratti - Top Achiever"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/0 lg:bg-gradient-to-l lg:from-white dark:lg:from-slate-900"></div>
              </div>
              <div className="p-10 md:p-14 flex flex-col justify-center">
                <Quote className="w-12 h-12 text-primary/20 mb-6" />
                <p className="text-xl md:text-2xl text-slate-700 dark:text-slate-200 leading-relaxed mb-8 italic font-medium">
                  &ldquo;{testimonials[0].feedback}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{testimonials[0].name}</h3>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">{testimonials[0].grade}</p>
                  </div>
                  <div className="ml-auto text-center bg-secondary/10 text-secondary px-4 py-2 rounded-xl">
                    <p className="text-2xl font-extrabold">{testimonials[0].percentage}</p>
                    <p className="text-xs font-medium">Score</p>
                  </div>
                </div>
                <div className="flex gap-1 mt-4">
                  {Array.from({ length: testimonials[0].stars }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Carousel for all testimonials */}
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white text-center mb-12">
          More Success Stories
        </h2>
        <Carousel
          opts={{ align: "start", loop: true }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {testimonials.slice(1).map((t, idx) => (
              <CarouselItem key={idx} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="border-none shadow-lg bg-white dark:bg-slate-900 h-full">
                  <CardContent className="p-8 flex flex-col h-full">
                    <Quote className="w-8 h-8 text-primary/20 mb-4" />
                    <p className="text-slate-600 dark:text-slate-300 italic leading-relaxed flex-1 mb-6">
                      &ldquo;{t.feedback}&rdquo;
                    </p>
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t.stars }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                      ))}
                    </div>
                    <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 bg-slate-200">
                        <Image src={t.image} alt={t.name} fill className="object-cover object-top" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{t.name}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{t.grade} • {t.percentage}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center gap-4 mt-8">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
      </div>
    </div>
  );
}
