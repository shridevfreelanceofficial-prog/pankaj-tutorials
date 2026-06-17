"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  CheckCircle2,
  Loader2,
  Send,
} from "lucide-react";
import { submitContactForm } from "./actions";
import { HeroBanner } from "@/components/ui/HeroBanner";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof formSchema>;

const contactDetails = [
  {
    icon: MapPin,
    label: "Our Address",
    value: "F-1, Shanti Apartments, C-1, Nerul East, Sector 11, Nerul, Navi Mumbai, Maharashtra 400706",
    href: "https://maps.google.com/?q=Pankaj+Tutorials+Nerul+Navi+Mumbai",
    color: "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20",
  },
  {
    icon: Phone,
    label: "Phone Number",
    value: "09819713137",
    href: "tel:09819713137",
    color: "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-900/20",
  },
  {
    icon: Mail,
    label: "Email Address",
    value: "info@pankajtutorials.com",
    href: "mailto:info@pankajtutorials.com",
    color: "text-purple-600 bg-purple-50 dark:text-purple-400 dark:bg-purple-900/20",
  },
  {
    icon: Clock,
    label: "Office Timings",
    value: "Mon – Sat: 9:00 AM – 8:00 PM\nSunday: Closed",
    href: null,
    color: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-900/20",
  },
];

export default function ContactUsPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", mobile: "", subject: "", message: "" },
  });

  async function onSubmit(values: FormValues) {
    setSubmitError(null);
    const result = await submitContactForm(values);
    if (result.success) {
      setIsSubmitted(true);
    } else {
      setSubmitError(result.message);
    }
  }

  return (
    <div className="flex flex-col w-full overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Hero */}
      <HeroBanner 
        title="Contact Us"
        subtitle="Have questions? We'd love to hear from you. Reach out and we'll respond promptly."
        imageSrc="/images/class_photos/c3.png"
        imageAlt="Contact Us"
      />

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        {/* Quick WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#25D366] text-white rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 mb-16 shadow-xl shadow-green-200 dark:shadow-green-900/30"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center shrink-0">
              <MessageCircle size={24} />
            </div>
            <div>
              <p className="font-bold text-lg">Chat with us on WhatsApp!</p>
              <p className="text-green-100 text-sm">Get instant replies. We typically respond within minutes.</p>
            </div>
          </div>
          <a
            href="https://wa.me/919819713137"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-white text-[#25D366] font-bold px-6 py-3 rounded-xl hover:bg-green-50 transition-colors"
          >
            Open WhatsApp
          </a>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-6">
              Get in Touch
            </h2>

            {contactDetails.map((detail, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-md flex items-start gap-4 group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${detail.color}`}>
                  <detail.icon size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    {detail.label}
                  </p>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      target={detail.href.startsWith("http") ? "_blank" : undefined}
                      rel={detail.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="font-semibold text-slate-800 dark:text-slate-200 hover:text-primary transition-colors break-words"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <p className="font-semibold text-slate-800 dark:text-slate-200 whitespace-pre-line">
                      {detail.value}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-12 text-center h-full flex flex-col items-center justify-center min-h-[400px]"
                >
                  <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
                    Message Sent!
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 text-lg max-w-sm mx-auto mb-8">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                  <Button
                    onClick={() => { setIsSubmitted(false); form.reset(); }}
                    variant="outline"
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-8 md:p-10"
                >
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
                    Send us a Message
                  </h2>

                  {submitError && (
                    <div className="bg-red-50 dark:bg-red-900/20 text-red-600 px-4 py-3 rounded-xl mb-6 text-sm">
                      {submitError}
                    </div>
                  )}

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Your Name *</FormLabel>
                              <FormControl>
                                <Input placeholder="Full name" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="mobile"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Mobile Number *</FormLabel>
                              <FormControl>
                                <Input placeholder="10-digit number" type="tel" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address *</FormLabel>
                            <FormControl>
                              <Input placeholder="your@email.com" type="email" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Subject *</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. Admission Inquiry, Fee Details..." {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message *</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Write your message here..."
                                className="resize-none min-h-[120px]"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button
                        type="submit"
                        size="lg"
                        disabled={form.formState.isSubmitting}
                        className="w-full h-14 text-base font-bold shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all"
                      >
                        {form.formState.isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sending...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-5 w-5" /> Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Google Maps Street View */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800"
        >
          <div className="bg-white dark:bg-slate-900 px-6 py-4 flex items-center gap-3 border-b border-slate-100 dark:border-slate-800">
            <MapPin className="text-primary w-5 h-5" />
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Find Us Here</p>
              <p className="text-sm text-slate-500">F-1, Shanti Apartments, Nerul East, Navi Mumbai</p>
            </div>
          </div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!4v1781629821127!6m8!1m7!1s-nE00DxOQcaExIEhpPbSHA!2m2!1d19.03866256232383!2d73.01992430307642!3f264.3061429205936!4f3.1553581032638647!5f1.168069198007557"
            width="100%"
            height="450"
            style={{ border: 0, display: "block" }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Pankaj Tutorials Location Street View"
          />
        </motion.div>
      </div>
    </div>
  );
}
