import React from "react";
import { Leaf, ShieldCheck, Truck, Utensils, Zap } from "lucide-react";

const trusts = [
  { icon: Leaf, label: "No Added Sugar" },
  { icon: Truck, label: "Dine-in / Takeaway" },
  { icon: ShieldCheck, label: "Vegetarian" },
  { icon: Utensils, label: "Healthy Options" },
  { icon: Zap, label: "Fresh Daily" },
];

export default function TrustBar() {
  return (
    <div className="bg-brand-cream py-12 border-y border-brand-charcoal/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {trusts.map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center space-y-3 group"
            >
              <div className="w-12 h-12 rounded-full bg-brand-charcoal/5 flex items-center justify-center text-brand-forest group-hover:bg-brand-forest group-hover:text-brand-cream transition-all duration-300">
                <item.icon size={24} />
              </div>
              <span className="text-sm font-bold text-brand-charcoal uppercase tracking-wider">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
