"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, ChefHat, Heart, Leaf } from "lucide-react";
import { RESTAURANT_NAME, CHEF } from "@/constants";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/restaurant-exterior.jpg"
            alt={`${RESTAURANT_NAME} exterior`}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/60 to-background" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center"
        >
          <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
            About Us
          </span>
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold text-cream mt-3">
            Our <span className="text-gold">Story</span>
          </h1>
        </motion.div>
      </section>

      {/* Restaurant Story */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-cream mb-8">
              Welcome to{" "}
              <span className="text-gold">{RESTAURANT_NAME}</span>
            </h2>
            <div className="space-y-6 text-text-muted leading-relaxed text-lg">
              <p>
                Himalayan Essence was born from a passion for sharing the
                extraordinary flavours and culinary traditions of the Himalayan
                region and the Indian subcontinent with the vibrant community of
                Galway, Ireland.
              </p>
              <p>
                Our journey began with a simple vision: to create a dining
                experience that transports guests to the heart of the Himalayas,
                where every dish tells a story of ancient recipes, aromatic
                spices, and the warmth of mountain hospitality.
              </p>
              <p>
                We believe that food is more than sustenance — it is a bridge
                between cultures, a celebration of heritage, and a way of
                bringing people together. At Himalayan Essence, every meal is
                prepared with this philosophy at its core.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Chef Section */}
      <section className="py-24 bg-dark-light/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
              The Culinary Mind
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-cream mt-3">
              Meet Our <span className="text-gold">Chef</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            {/* Chef Photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 relative"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden relative bg-primary/50 border border-primary-light/20">
                <Image
                  src={CHEF.image}
                  alt={CHEF.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                {/* Fallback overlay in case image doesn't exist yet */}
                <div className="absolute inset-0 flex items-center justify-center bg-primary/30">
                  <div className="text-center">
                    <ChefHat size={48} className="text-gold mx-auto mb-3" />
                    <p className="text-cream text-sm font-medium">
                      Chef photo coming soon
                    </p>
                  </div>
                </div>
              </div>
              {/* Decorative border */}
              <div className="absolute -bottom-4 -left-4 w-full h-full border-2 border-gold/20 rounded-2xl -z-10" />
            </motion.div>

            {/* Chef Bio */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-3"
            >
              <h3 className="font-heading text-3xl font-bold text-cream mb-2">
                {CHEF.name}
              </h3>
              <p className="text-gold font-medium text-lg mb-8">
                {CHEF.title}
              </p>

              <div className="space-y-5 text-text-muted leading-relaxed">
                {CHEF.bio.split("\n\n").map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
              What We Believe In
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-cream mt-3">
              Our <span className="text-gold">Philosophy</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Leaf,
                title: "Fresh & Authentic",
                text: "We source the finest spices directly and use only the freshest local produce. Every ingredient is chosen with care to deliver flavours that are true to their origin.",
              },
              {
                icon: Heart,
                title: "Cooked with Love",
                text: "Each dish is prepared with the same passion and attention that you would find in a family kitchen in the Himalayan foothills. No shortcuts, no compromises.",
              },
              {
                icon: ChefHat,
                title: "Fine Dining Heritage",
                text: "We honour centuries-old cooking techniques while presenting them with a contemporary elegance, creating a dining experience that is both rooted and refined.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-8 rounded-2xl bg-dark-light/50 border border-primary-light/10"
              >
                <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-gold/10 flex items-center justify-center">
                  <item.icon size={28} className="text-gold" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-cream mb-3">
                  {item.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interior Image */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[21/9] rounded-2xl overflow-hidden"
          >
            <Image
              src="/images/restaurant-interior.jpg"
              alt={`${RESTAURANT_NAME} dining area`}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-cream mb-6">
              Come Experience the{" "}
              <span className="text-gold">Himalayas</span>
            </h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto mb-10">
              Join us for an unforgettable culinary journey. Reserve your table
              or order online today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/reservations"
                className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-dark font-semibold px-8 py-4 rounded-lg transition-all hover:shadow-lg hover:shadow-gold/20"
              >
                <CalendarDays size={18} />
                Reserve a Table
              </Link>
              <Link
                href="/order"
                className="group inline-flex items-center gap-2 border-2 border-gold/50 hover:border-gold text-gold hover:text-gold-light px-8 py-4 rounded-lg font-semibold transition-all"
              >
                Order Online
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
