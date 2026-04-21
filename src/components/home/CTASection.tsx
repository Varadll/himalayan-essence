"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, CalendarDays } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#1c1208] via-background to-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-cream mb-6">
            Ready to Experience the{" "}
            <span className="text-gold">Himalayas?</span>
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Whether you dine with us or enjoy our food at home, every meal is a
            journey to the heart of the Himalayas.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/order"
              className="inline-flex items-center gap-3 bg-gold hover:bg-gold-light text-dark font-semibold px-8 py-4 rounded-lg text-base transition-all hover:shadow-lg hover:shadow-gold/20"
            >
              <ShoppingBag size={20} />
              Order Online
            </Link>
            <Link
              href="/reservations"
              className="inline-flex items-center gap-3 border-2 border-gold/50 hover:border-gold text-gold hover:text-gold-light px-8 py-4 rounded-lg text-base font-semibold transition-all"
            >
              <CalendarDays size={20} />
              Reserve a Table
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
