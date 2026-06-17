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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, Loader2, BookOpen, Phone, MessageCircle } from "lucide-react";
import { submitAdmissionForm } from "./actions";
import { HeroBanner } from "@/components/ui/HeroBanner";

const formSchema = z.object({
  studentName: z.string().min(2, "Student name must be at least 2 characters"),
  parentName: z.string().min(2, "Parent name must be at least 2 characters"),
  mobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number"),
  email: z.string().email("Please enter a valid email address"),
  standard: z.string().min(1, "Please select a standard"),
  board: z.string().min(1, "Please select a board"),
  subjectStream: z.string().min(1, "Please enter preferred subject/stream"),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const benefits = [
  "Expert faculty with 15+ years of experience",
  "Small batches for personalised attention",
  "Regular tests & comprehensive evaluations",
  "Parent-teacher meetings & progress reports",
  "Activity-based learning beyond academics",
  "100% board results track record",
];

export default function AdmissionPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentName: "",
      parentName: "",
      mobile: "",
      email: "",
      standard: "",
      board: "",
      subjectStream: "",
      message: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setSubmitError(null);
    const result = await submitAdmissionForm(values);
    if (result.success) {
      setIsSubmitted(true);
    } else {
      setSubmitError(result.message);
    }
  }

  return (
    <div className="flex flex-col w-full overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <HeroBanner 
        title="Start Your Journey"
        subtitle="Take the first step towards academic excellence. Fill in the form below and our team will reach out to you."
        imageSrc="/images/class_photos/c2.png"
        imageAlt="Admissions Open"
      />

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left: Benefits */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-6">
                Why Join Pankaj Tutorials?
              </h2>
              <ul className="space-y-4">
                {benefits.map((benefit, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-3 text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Quick Contact */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-md space-y-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-lg">
                Prefer to talk directly?
              </h3>
              <a
                href="tel:09819713137"
                className="flex items-center gap-3 p-3 rounded-xl bg-primary/10 text-primary font-semibold hover:bg-primary hover:text-white transition-all"
              >
                <Phone size={20} /> 09819713137
              </a>
              <a
                href="https://wa.me/919819713137"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 font-semibold hover:bg-emerald-500 hover:text-white transition-all"
              >
                <MessageCircle size={20} /> WhatsApp Us
              </a>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-12 text-center"
                >
                  <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
                    Application Received!
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 text-lg max-w-md mx-auto mb-8">
                    Thank you! Your admission inquiry has been submitted. Our team will contact you within 24 hours.
                  </p>
                  <Button
                    onClick={() => { setIsSubmitted(false); form.reset(); }}
                    variant="outline"
                  >
                    Submit Another Application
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
                    Admission Inquiry Form
                  </h2>

                  {submitError && (
                    <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-4 py-3 rounded-xl mb-6 text-sm">
                      {submitError}
                    </div>
                  )}

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="studentName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Student Name *</FormLabel>
                              <FormControl>
                                <Input placeholder="Enter student's full name" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="parentName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Parent / Guardian Name *</FormLabel>
                              <FormControl>
                                <Input placeholder="Enter parent's full name" {...field} />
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
                                <Input placeholder="10-digit mobile number" type="tel" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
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
                          name="standard"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Standard / Grade *</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select standard" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {["5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th"].map((std) => (
                                    <SelectItem key={std} value={std}>{std} Standard</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="board"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Board *</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select board" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {["SSC", "HSC", "ICSE", "CBSE"].map((b) => (
                                    <SelectItem key={b} value={b}>{b}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="subjectStream"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Preferred Subject / Stream *</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. Science, Commerce, Mathematics, All subjects" {...field} />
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
                            <FormLabel>Additional Message (Optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Any specific queries or information you'd like to share..."
                                className="resize-none min-h-[100px]"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="flex flex-col sm:flex-row gap-4 pt-2">
                        <Button
                          type="submit"
                          size="lg"
                          disabled={form.formState.isSubmitting}
                          className="flex-1 h-14 text-base font-bold shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all"
                        >
                          {form.formState.isSubmitting ? (
                            <>
                              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                              Submitting...
                            </>
                          ) : (
                            "Apply Now →"
                          )}
                        </Button>
                        <a href="tel:09819713137" className="flex-1">
                          <Button
                            type="button"
                            size="lg"
                            variant="outline"
                            className="w-full h-14 text-base border-2"
                          >
                            <Phone className="mr-2 h-5 w-5" /> Contact for Inquiry
                          </Button>
                        </a>
                      </div>

                      <p className="text-xs text-slate-400 text-center">
                        By submitting, you agree to be contacted by Pankaj Tutorials regarding your inquiry.
                      </p>
                    </form>
                  </Form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
