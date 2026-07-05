"use client";

import React from "react";
import { motion } from "framer-motion";
import { MenuItem } from "@/data/menu";
import { Leaf, Snowflake, Sprout, Ban } from "lucide-react";
import { cn } from "@/lib/utils";

interface MenuCardProps {
  item: MenuItem;
}

const badgeIcons = {
  seasonal: { icon: Snowflake, color: "bg-blue-100 text-blue-600" },
  vegetarian: { icon: Sprout, color: "bg-green-100 text-green-600" },
  jain: { icon: Leaf, color: "bg-orange-100 text-orange-600" },
  "no-added-sugar": { icon: Ban, color: "bg-brand-amber/20 text-brand-charcoal" },
};

export default function MenuCard({ item }: MenuCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -6 }}
      className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-charcoal/5 flex flex-col h-full group"
    >
      {/* Visual Placeholder */}
      <div className="aspect-square w-full rounded-2xl bg-brand-cream relative mb-6 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-brand-charcoal/10 font-bold uppercase tracking-widest text-xs">
          Product Image
        </div>

        {/* Floating Category Badge */}
        <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-brand-charcoal uppercase tracking-widest shadow-sm">
          {item.category}
        </div>

        {/* Badges Overlay */}
        <div className="absolute bottom-4 right-4 flex flex-col items-end gap-2">
          {item.badges?.map((badge) => {
            const config = badgeIcons[badge];
            return (
              <div
                key={badge}
                className={cn(
                  "p-2 rounded-full shadow-sm backdrop-blur-sm",
                  config.color
                )}
                title={badge.replace(/-/g, " ")}
              >
                <config.icon size={14} />
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h4 className="text-xl font-display font-black text-brand-charcoal group-hover:text-brand-forest transition-colors leading-tight">
            {item.name}
          </h4>
          <span className="text-lg font-bold text-brand-charcoal">
            ₹{item.price}
          </span>
        </div>
        {item.description && (
          <p className="text-sm text-brand-charcoal/60 font-light line-clamp-2">
            {item.description}
          </p>
        )}
      </div>

      <button className="mt-6 w-full py-3 rounded-2xl bg-brand-cream text-brand-charcoal font-bold text-sm uppercase tracking-widest hover:bg-brand-forest hover:text-white transition-all duration-300">
        Add to Order
      </button>
    </motion.div>
  );
}
