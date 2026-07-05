"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Instagram, ExternalLink } from "lucide-react";

export default function LocationMap() {
  return (
    <section id="location" className="py-24 bg-brand-cream/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-brand-charcoal text-brand-cream rounded-4xl p-10 md:p-16 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-black mb-8">
                FIND US IN <br />
                <span className="text-brand-amber">DAHANU.</span>
              </h2>

              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin className="text-brand-amber" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-brand-amber mb-1">
                      Address
                    </p>
                    <p className="text-lg font-light opacity-80">
                      Shop No. 2, Sea Breeze Apartment, Parnaka, <br />
                      Dahanu (401601), Maharashtra
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <Phone className="text-brand-amber" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-brand-amber mb-1">
                      Phone
                    </p>
                    <a href="tel:09529557298" className="text-2xl font-display font-bold hover:text-brand-amber transition-colors">
                      095295 57298
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <Clock className="text-brand-amber" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-brand-amber mb-1">
                      Hours
                    </p>
                    <p className="text-lg font-light opacity-80">
                      Open Daily: 10:00 AM – 11:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Fruit+Katta+Dahanu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-brand-amber text-brand-charcoal px-6 py-3 rounded-full font-bold text-sm uppercase tracking-widest hover:scale-105 transition-transform"
              >
                <span>Get Directions</span>
                <ExternalLink size={16} />
              </a>
              <a
                href="#"
                className="flex items-center space-x-2 border border-white/20 px-6 py-3 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-white/10 transition-colors"
              >
                <Instagram size={16} />
                <span>Instagram</span>
              </a>
            </div>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-4xl overflow-hidden shadow-xl border-8 border-white min-h-[400px]"
          >
            {/*
              Note: In a real production app, you'd use a real Google Maps embed code.
              I will use a placeholder iframe for styling.
            */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3748.270928236124!2d72.724732!3d19.986348!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be723467663e031%3A0x6335122f085c8f8d!2sFruit%20Katta!5e0!3m2!1sen!2sin!4v1714820000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
