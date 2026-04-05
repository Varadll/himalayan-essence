"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ShoppingBag, Star, Leaf, Wheat, Info } from "lucide-react";
import { MenuTabs } from "@/components/menu/MenuTabs";
import { MenuCategory } from "@/components/menu/MenuCategory";
import { deliveryMenu, type MenuType } from "@/data/menu";
import { ALLERGEN_NOTICE } from "@/constants";

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState<MenuType>("delivery");

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
            Our Menu
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-cream mt-3 mb-4">
            Explore Our <span className="text-gold">Flavours</span>
          </h1>
          <p className="text-text-muted max-w-xl mx-auto">
            {deliveryMenu.tagline}
          </p>
        </motion.div>

        {/* Tabs */}
        <MenuTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12 text-xs text-text-muted"
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="px-1.5 py-0.5 rounded bg-green-900/30 text-green-400 border border-green-800/30 font-bold">
              V
            </span>
            Vegetarian
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="px-1.5 py-0.5 rounded bg-emerald-900/30 text-emerald-400 border border-emerald-800/30 font-bold">
              VG
            </span>
            Vegan
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="px-1.5 py-0.5 rounded bg-amber-900/30 text-amber-400 border border-amber-800/30 font-bold">
              GF
            </span>
            Gluten Free
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Star size={12} className="text-gold fill-gold" />
            Chef Recommendation
          </span>
        </motion.div>

        {/* Menu Content */}
        {activeTab === "delivery" ? (
          <motion.div
            key="delivery"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-16"
          >
            {/* Category quick nav */}
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {deliveryMenu.categories.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.slug}`}
                  className="px-3 py-1.5 text-xs font-medium text-text-muted hover:text-gold bg-dark-light/50 hover:bg-gold/10 border border-primary-light/10 hover:border-gold/20 rounded-full transition-all"
                >
                  {cat.name}
                </a>
              ))}
            </div>

            {deliveryMenu.categories.map((category) => (
              <MenuCategory key={category.id} category={category} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="dine_in"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold/10 flex items-center justify-center">
              <Leaf size={36} className="text-gold" />
            </div>
            <h2 className="font-heading text-3xl font-bold text-cream mb-4">
              Dine-In Menu <span className="text-gold">Coming Soon</span>
            </h2>
            <p className="text-text-muted max-w-md mx-auto mb-8">
              Our exclusive dine-in menu is being carefully crafted by Chef
              Rajesh. Stay tuned for a curated fine-dining experience.
            </p>
            <Link
              href="/reservations"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-dark font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Reserve a Table
            </Link>
          </motion.div>
        )}

        {/* Allergen Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 p-6 rounded-2xl bg-dark-light/50 border border-primary-light/10"
        >
          <div className="flex items-start gap-3">
            <Info size={20} className="text-gold shrink-0 mt-0.5" />
            <div>
              <h3 className="font-heading text-lg font-semibold text-cream mb-2">
                Allergen Information
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">
                {ALLERGEN_NOTICE}
              </p>
              <div className="flex flex-wrap gap-3 mt-3 text-xs text-text-muted/70">
                <span className="inline-flex items-center gap-1">
                  <Leaf size={12} /> (V) Vegetarian
                </span>
                <span className="inline-flex items-center gap-1">
                  <Leaf size={12} /> (VG) Vegan
                </span>
                <span className="inline-flex items-center gap-1">
                  <Wheat size={12} /> (GF) Gluten Free
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Floating Order CTA */}
        <div className="fixed bottom-6 right-6 z-40">
          <Link
            href="/order"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-dark font-semibold px-6 py-3 rounded-full shadow-lg shadow-gold/20 transition-all hover:scale-105"
          >
            <ShoppingBag size={18} />
            Order Now
          </Link>
        </div>
      </div>
    </div>
  );
}
