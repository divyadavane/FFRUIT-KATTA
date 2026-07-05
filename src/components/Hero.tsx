"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import HeroScene3D from "./HeroScene3D";
import { Star, Zap } from "lucide-react";
import FloatingFruit from "./FloatingFruit";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as any,
    },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-hero-gradient flex items-center">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <FloatingFruit
          className="absolute top-[20%] left-[10%] text-brand-charcoal/10"
          delay={0}
        />
        <FloatingFruit
          className="absolute bottom-[20%] left-[5%] text-brand-charcoal/10"
          delay={1.5}
          duration={6}
        />
        <FloatingFruit
          className="absolute top-[10%] right-[15%] text-brand-charcoal/10"
          delay={2}
          duration={7}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="z-10"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center space-x-2 bg-brand-charcoal/5 backdrop-blur-sm border border-brand-charcoal/10 px-4 py-2 rounded-full mb-8"
            >
              <div className="flex -space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill="#F5A623"
                    className="text-brand-marigold"
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-brand-charcoal">
                4.9★ · 29 reviews
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-6xl md:text-8xl font-display font-black text-brand-charcoal leading-[0.9] mb-8"
            >
              FRESHNESS <br />
              <span className="text-brand-forest">REDEFINED.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-brand-charcoal/80 font-light max-w-xl mb-12 leading-relaxed"
            >
              Premium smoothies, fruit bowls, and cold-pressed juices. Hand-crafted in
              Dahanu with zero added sugar and 100% passion.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <a href="#menu" className="btn-primary">
                View Menu
              </a>
              <a href="#location" className="btn-outline">
                Order Online
              </a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-12 flex items-center space-x-6 text-brand-charcoal/60"
            >
              <div className="flex items-center space-x-2">
                <Zap size={20} className="text-brand-forest" />
                <span className="text-sm font-semibold uppercase tracking-wider">
                  Fresh Daily
                </span>
              </div>
              <div className="w-px h-8 bg-brand-charcoal/10" />
              <div className="flex items-center space-x-2">
                <Zap size={20} className="text-brand-forest" />
                <span className="text-sm font-semibold uppercase tracking-wider">
                  No Added Sugar
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* 3D Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            className="relative lg:absolute lg:right-[-10%] lg:w-[60%] h-full flex items-center justify-center"
          >
            <HeroScene3D />

            {/* Floating Badge Overlay */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 right-[10%] bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-brand-cream z-20 hidden md:block"
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-brand-amber rounded-full flex items-center justify-center">
                  <Zap className="text-brand-charcoal" />
                </div>
                <div>
                  <p className="text-xs text-brand-charcoal/60 uppercase font-bold tracking-widest">
                    Health First
                  </p>
                  <p className="text-lg font-display font-black text-brand-charcoal">
                    100% Natural
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
