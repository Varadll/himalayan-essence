"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CHEF } from "@/constants";

export function AboutPreview() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
              Our Story
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-cream mt-3 mb-6">
              A Taste of the{" "}
              <span className="text-gold">Himalayas</span>
            </h2>
            <p className="text-text-muted leading-relaxed mb-6">
              Born from a deep love for the rich culinary traditions of the
              Himalayan region, Himalayan Essence brings you an authentic dining
              experience right here in Galway. Our recipes have been passed down
              through generations, each dish telling a story of the mountains,
              valleys, and vibrant cultures of India.
            </p>
            <p className="text-text-muted leading-relaxed mb-4">
              Led by <span className="text-cream font-medium">{CHEF.name}</span>,
              our kitchen combines traditional spices and time-honoured cooking
              techniques with a contemporary fine-dining style — creating
              memorable dishes that celebrate both tradition and global
              inspiration.
            </p>
            <p className="text-text-muted leading-relaxed mb-8">
              From the first sizzle of our tandoor to the final garnish on your
              plate, we pour our heart and soul into every meal.
            </p>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-gold hover:text-gold-light font-semibold transition-colors"
            >
              Read Our Full Story
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>

          {/* Interior Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
              <Image
                src="/images/restaurant-interior.jpg"
                alt="Himalayan Essence restaurant interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Decorative border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-gold/20 rounded-2xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
