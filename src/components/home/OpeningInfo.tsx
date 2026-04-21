"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Car } from "lucide-react";
import {
  RESTAURANT_ADDRESS,
  OPENING_HOURS,
  PARKING_INFO,
} from "@/constants";

export function OpeningInfo() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Address */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center p-8 rounded-2xl bg-dark-light/80 border border-gold/20 hover:border-gold/40 transition-colors"
          >
            <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-gold/15 flex items-center justify-center">
              <MapPin size={28} className="text-gold" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-cream mb-3">
              Find Us
            </h3>
            <p className="text-text-muted text-sm leading-relaxed">
              {RESTAURANT_ADDRESS.street}
              <br />
              {RESTAURANT_ADDRESS.street2}
              <br />
              {RESTAURANT_ADDRESS.city}, {RESTAURANT_ADDRESS.eircode}
            </p>
          </motion.div>

          {/* Opening Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center p-8 rounded-2xl bg-dark-light/80 border border-gold/20 hover:border-gold/40 transition-colors"
          >
            <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-gold/15 flex items-center justify-center">
              <Clock size={28} className="text-gold" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-cream mb-3">
              Opening Hours
            </h3>
            <div className="space-y-1.5">
              {OPENING_HOURS.map((item) => (
                <div
                  key={item.day}
                  className="flex justify-between text-sm text-text-muted px-2"
                >
                  <span>{item.day}</span>
                  <span className="text-gold/80">{item.hours}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Parking */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center p-8 rounded-2xl bg-dark-light/80 border border-gold/20 hover:border-gold/40 transition-colors"
          >
            <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-gold/15 flex items-center justify-center">
              <Car size={28} className="text-gold" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-cream mb-3">
              Parking
            </h3>
            <p className="text-text-muted text-sm leading-relaxed">
              {PARKING_INFO}
            </p>
            <p className="text-gold/40 text-xs mt-3">
              Convenient parking right at our doorstep
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
