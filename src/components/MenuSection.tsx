"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuData, categories } from "@/data/menu";
import MenuCard from "./MenuCard";
import { Search } from "lucide-react";

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    return menuData.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesSearch = item.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Split items for Sweet Escape special section if needed, or just standard grid
  const displayItems = filteredItems.filter(item => item.category !== "Sweet Escape");

  return (
    <section id="menu" className="py-24 bg-brand-cream/50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-display font-black text-brand-charcoal mb-6"
          >
            OUR MENU
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-brand-charcoal/60 font-light"
          >
            Every item is hand-crafted with seasonal fruits and zero added sugar.
            Freshness you can taste, health you can feel.
          </motion.p>
        </div>

        {/* Filter & Search */}
        <div className="mb-12 space-y-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all relative ${
                  activeCategory === cat
                    ? "text-white"
                    : "text-brand-charcoal/60 hover:text-brand-charcoal hover:bg-brand-charcoal/5"
                }`}
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-brand-forest rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {cat}
              </button>
            ))}
          </div>

          <div className="max-w-md mx-auto relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-charcoal/30"
              size={20}
            />
            <input
              type="text"
              placeholder="Search for your favorite drink..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-brand-charcoal/10 rounded-full py-4 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-brand-forest/20 transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-24">
            <p className="text-xl text-brand-charcoal/40 font-display font-bold">
              No items found. Try a different search or category!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
