"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "restaurant" | "food" | "events";
}

// Using available images for now — more will be added later
const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "/images/restaurant-exterior.jpg",
    alt: "Himalayan Essence restaurant exterior",
    category: "restaurant",
  },
  {
    id: "2",
    src: "/images/restaurant-interior.jpg",
    alt: "Himalayan Essence dining area",
    category: "restaurant",
  },
  {
    id: "3",
    src: "/images/logo.png",
    alt: "Himalayan Essence logo",
    category: "restaurant",
  },
];

const categories = [
  { id: "all", label: "All" },
  { id: "restaurant", label: "Restaurant" },
  { id: "food", label: "Food" },
  { id: "events", label: "Events" },
] as const;

type CategoryFilter = "all" | GalleryImage["category"];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [lightboxImage, setLightboxImage] = useState<GalleryImage | null>(null);

  const filteredImages =
    activeFilter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter);

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
            Visual Journey
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-cream mt-3 mb-4">
            Our <span className="text-gold">Gallery</span>
          </h1>
          <p className="text-text-muted max-w-xl mx-auto">
            A glimpse into the flavours, ambiance, and warmth of Himalayan
            Essence.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-dark-light/50 border border-primary-light/20 rounded-xl p-1.5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id as CategoryFilter)}
                className={`relative px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  activeFilter === cat.id
                    ? "text-dark"
                    : "text-text-muted hover:text-cream"
                }`}
              >
                {activeFilter === cat.id && (
                  <motion.div
                    layoutId="galleryFilter"
                    className="absolute inset-0 bg-gold rounded-lg"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer"
                onClick={() => setLightboxImage(image)}
              >
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-primary-light/10 group-hover:border-gold/30 transition-colors">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/20 transition-colors" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredImages.length === 0 && (
          <div className="text-center py-20">
            <p className="text-text-muted text-lg">
              More photos coming soon!
            </p>
          </div>
        )}

        {/* Coming Soon Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 text-center p-8 rounded-2xl bg-dark-light/50 border border-primary-light/10"
        >
          <h3 className="font-heading text-xl font-semibold text-cream mb-2">
            More Photos Coming Soon
          </h3>
          <p className="text-text-muted text-sm">
            We&apos;re getting ready to open our doors! Stay tuned for more
            photos of our dishes, events, and dining experience.
          </p>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-dark/95 flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 text-cream hover:text-gold transition-colors z-50"
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full aspect-[4/3]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                fill
                className="object-contain rounded-xl"
                sizes="100vw"
                quality={90}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
