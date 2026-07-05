"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] relative rounded-4xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-brand-amber/20 z-10" />
              <div className="bg-brand-charcoal/10 w-full h-full flex items-center justify-center text-brand-charcoal/20 font-black text-4xl italic">
                {/* Placeholder for professional product/lifestyle photography */}
                LIFESTYLE IMAGE
              </div>
            </div>
            {/* Decorative Card Overlapping */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-8 -right-8 bg-brand-forest text-brand-cream p-8 rounded-3xl shadow-xl max-w-xs hidden md:block"
            >
              <p className="font-display font-bold text-xl mb-2">Since 2023</p>
              <p className="text-sm font-light opacity-80 leading-relaxed">
                Born in Dahanu to fuel the local gym-goers and health enthusiasts.
              </p>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-brand-forest font-bold uppercase tracking-[0.2em] text-sm mb-4">
                Our Story
              </h3>
              <h2 className="text-5xl md:text-6xl font-display font-black text-brand-charcoal leading-[1.1]">
                Fueling Dahanu with <br />
                <span className="text-brand-marigold italic underline decoration-brand-charcoal decoration-4 underline-offset-8">
                  Pure Energy.
                </span>
              </h2>
            </div>

            <div className="space-y-6 text-brand-charcoal/70 text-lg font-light leading-relaxed">
              <p>
                Fruit Katta started as a passion project — &quot;By Corporate Majdoor&quot; — with a simple
                mission: to bring premium, gym-friendly, and diet-conscious drinks to the
                cozy coastal town of Dahanu.
              </p>
              <p>
                We believe that health shouldn&apos;t be a chore. Every smoothie bowl and cold-pressed
                juice we serve is a testament to quality, freshness, and the belief that
                real food doesn&apos;t need added sugar to taste amazing.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-brand-charcoal/10">
              <div>
                <p className="text-4xl font-display font-black text-brand-charcoal">100%</p>
                <p className="text-sm text-brand-charcoal/50 uppercase font-bold tracking-widest mt-1">
                  Natural Ingredients
                </p>
              </div>
              <div>
                <p className="text-4xl font-display font-black text-brand-charcoal">0</p>
                <p className="text-sm text-brand-charcoal/50 uppercase font-bold tracking-widest mt-1">
                  Added Sugar
                </p>
              </div>
            </div>

            <button className="btn-outline border-brand-forest text-brand-forest hover:bg-brand-forest hover:text-white">
              Learn More About Us
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
