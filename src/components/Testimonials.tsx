"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Regular Customer",
    text: "The Chickoo Royal is hands down the best smoothie in Dahanu. I love that they don't add any sugar!",
    rating: 5,
  },
  {
    name: "Sneha Patel",
    role: "Fitness Enthusiast",
    text: "Finally a place where I can eat without worrying about my diet. The Health Freak Bowl is my post-workout go-to.",
    rating: 5,
  },
  {
    name: "Amit Varma",
    role: "Local Resident",
    text: "Great atmosphere and even better drinks. Fruit Katta is a much-needed addition to Dahanu's food scene.",
    rating: 4.9,
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="reviews" className="py-24 bg-brand-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex space-x-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} fill="#F5A623" className="text-brand-marigold" />
            ))}
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-black text-brand-charcoal mb-4">
            4.9★ RATED ON GOOGLE
          </h2>
          <p className="text-xl text-brand-charcoal/60 font-light">
            Don&apos;t just take our word for it. Here&apos;s what our community says.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="bg-white rounded-4xl p-12 shadow-xl border border-brand-charcoal/5 relative"
              >
                <Quote className="absolute top-8 left-8 text-brand-marigold/10" size={80} />
                <div className="relative z-10">
                  <p className="text-2xl md:text-3xl font-display font-medium text-brand-charcoal leading-relaxed mb-8 italic">
                    &quot;{testimonials[index].text}&quot;
                  </p>
                  <div>
                    <p className="text-xl font-bold text-brand-charcoal">
                      {testimonials[index].name}
                    </p>
                    <p className="text-brand-forest font-semibold uppercase tracking-widest text-sm">
                      {testimonials[index].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-center mt-12 space-x-4">
            <button
              onClick={prev}
              className="p-4 rounded-full bg-white border border-brand-charcoal/10 text-brand-charcoal hover:bg-brand-forest hover:text-white transition-all shadow-md"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={next}
              className="p-4 rounded-full bg-white border border-brand-charcoal/10 text-brand-charcoal hover:bg-brand-forest hover:text-white transition-all shadow-md"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
