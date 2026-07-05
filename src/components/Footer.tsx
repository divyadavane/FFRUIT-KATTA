import React from "react";
import Link from "next/link";
import { Instagram, MapPin, Phone, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal text-brand-cream py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <Link href="/" className="flex flex-col">
            <span className="text-3xl font-display font-black leading-none">
              FRUIT KATTA
            </span>
            <span className="text-xs font-medium tracking-widest text-brand-amber uppercase">
              By Corporate Majdoor
            </span>
          </Link>
          <p className="text-brand-cream/70 font-light leading-relaxed">
            Dahanu&apos;s premium wellness café serving cold-pressed juices,
            hand-crafted smoothies, and healthy bowls with no added sugar.
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-brand-cream/20 flex items-center justify-center hover:bg-brand-amber hover:text-brand-charcoal transition-all"
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-display font-bold mb-6">Explore</h4>
          <ul className="space-y-4 text-brand-cream/70">
            <li><Link href="#menu" className="hover:text-brand-amber transition-colors">Our Menu</Link></li>
            <li><Link href="#about" className="hover:text-brand-amber transition-colors">Our Story</Link></li>
            <li><Link href="#reviews" className="hover:text-brand-amber transition-colors">Testimonials</Link></li>
            <li><Link href="#location" className="hover:text-brand-amber transition-colors">Find Us</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xl font-display font-bold mb-6">Contact</h4>
          <ul className="space-y-4 text-brand-cream/70">
            <li className="flex items-start space-x-3">
              <MapPin size={20} className="text-brand-amber shrink-0" />
              <span>Shop No. 2, Sea Breeze Apartment, Parnaka, Dahanu (401601)</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={20} className="text-brand-amber shrink-0" />
              <a href="tel:09529557298" className="hover:text-brand-amber transition-colors">095295 57298</a>
            </li>
            <li className="flex items-center space-x-3">
              <Clock size={20} className="text-brand-amber shrink-0" />
              <span>Open Daily: 10 AM - 11 PM</span>
            </li>
          </ul>
        </div>

        {/* Newsletter/CTA */}
        <div>
          <h4 className="text-xl font-display font-bold mb-6">Stay Fresh</h4>
          <p className="text-brand-cream/70 text-sm mb-4">
            Follow us for seasonal specials and health tips.
          </p>
          <Link href="#menu" className="btn-primary bg-brand-amber text-brand-charcoal block text-center">
            View Menu
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-brand-cream/10 text-center text-brand-cream/40 text-sm">
        <p>© {new Date().getFullYear()} Fruit Katta. All Rights Reserved. Crafted for wellness.</p>
      </div>
    </footer>
  );
}
