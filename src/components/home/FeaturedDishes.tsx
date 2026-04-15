"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";
import { featuredDishes } from "@/data/menu";

export function FeaturedDishes() {
  return (
    <section className="py-24 bg-dark-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
            Chef&apos;s Selection
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-cream mt-3 mb-4">
            Featured <span className="text-gold">Dishes</span>
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            Hand-picked favourites from our menu, crafted with passion by Chef
            Rajesh Godiyal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredDishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-dark/80 border border-primary-light/20 rounded-2xl overflow-hidden hover:border-gold/30 transition-all duration-300"
            >
              {/* Optional dish image */}
              {dish.image && (
                <div className="relative w-full h-48 overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
                </div>
              )}

              <div className="p-6 relative">
              {/* Chef recommended badge */}
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center gap-1 bg-gold/10 text-gold px-2.5 py-1 rounded-full text-xs font-medium">
                  <Star size={12} className="fill-gold" />
                  Chef&apos;s Pick
                </span>
              </div>

              {/* Dietary badges */}
              <div className="flex gap-2 mb-3">
                {dish.isVegetarian && (
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-900/30 text-green-400 border border-green-800/30">
                    V
                  </span>
                )}
                {dish.isVegan && (
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-900/30 text-emerald-400 border border-emerald-800/30">
                    VG
                  </span>
                )}
                {dish.isGlutenFree && (
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-900/30 text-amber-400 border border-amber-800/30">
                    GF
                  </span>
                )}
              </div>

              <h3 className="font-heading text-xl font-semibold text-cream mb-2 group-hover:text-gold transition-colors">
                {dish.name}
              </h3>

              <p className="text-text-muted text-sm leading-relaxed mb-4 line-clamp-2">
                {dish.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="font-heading text-2xl font-bold text-gold">
                  &euro;{dish.price.toFixed(2)}
                </span>
                {/* Spice level dots */}
                {dish.spiceLevel > 0 && (
                  <div className="flex gap-1">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-2 rounded-full ${
                          i < dish.spiceLevel
                            ? "bg-red-500"
                            : "bg-primary-light/30"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            href="/menu"
            className="group inline-flex items-center gap-2 text-gold hover:text-gold-light font-semibold text-lg transition-colors"
          >
            View Full Menu
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
