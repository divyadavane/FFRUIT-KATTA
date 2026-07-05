"use client";

import React from "react";
import { motion } from "framer-motion";
import { menuData } from "@/data/menu";
import MenuCard from "./MenuCard";

export default function CheatDayHighlight() {
  const sweetEscapes = menuData.filter((item) => item.category === "Sweet Escape");

  return (
    <section className="py-24 bg-brand-amber relative overflow-hidden">
      {/* Decorative Background Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-marigold/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-marigold/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h3 className="text-brand-charcoal font-bold uppercase tracking-[0.2em] text-sm mb-4">
              The Sweet Escape
            </h3>
            <h2 className="text-5xl md:text-7xl font-display font-black text-brand-charcoal leading-none">
              CHEAT DAY? <br />
              <span className="text-white">MAKE IT COUNT.</span>
            </h2>
          </div>
          <p className="text-brand-charcoal/70 text-lg font-medium max-w-sm">
            Our visually distinct and playful &quot;Sweet Escape&quot; menu for those days
            when you need a little extra love.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {sweetEscapes.slice(0, 4).map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-12 text-center">
            <button className="btn-primary bg-brand-charcoal hover:bg-brand-forest">
                View Full Dessert Menu
            </button>
        </div>
      </div>
    </section>
  );
}
