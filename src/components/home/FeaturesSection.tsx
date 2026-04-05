"use client";

import { motion } from "framer-motion";
import { ChefHat, Flame, Leaf, Truck } from "lucide-react";

const features = [
  {
    icon: ChefHat,
    title: "Expert Chefs",
    description:
      "Our master chefs bring decades of experience from the Himalayan region, crafting each dish with authenticity and passion.",
  },
  {
    icon: Flame,
    title: "Tandoori Specialties",
    description:
      "Experience the smoky, charred perfection of our traditional clay oven dishes, prepared fresh to order.",
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description:
      "We source the finest spices and freshest local ingredients to ensure every bite is bursting with flavour.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description:
      "Enjoy our authentic cuisine from the comfort of your home with fast delivery across Galway.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-8 rounded-2xl bg-dark-light/50 border border-primary-light/10 hover:border-gold/20 transition-colors"
            >
              <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-gold/10 flex items-center justify-center">
                <feature.icon size={28} className="text-gold" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-cream mb-3">
                {feature.title}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
