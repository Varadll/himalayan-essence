"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Car, Navigation } from "lucide-react";
import {
  RESTAURANT_NAME,
  RESTAURANT_ADDRESS,
  RESTAURANT_PHONE,
  RESTAURANT_EMAIL,
  OPENING_HOURS,
  PARKING_INFO,
  SOCIAL_LINKS,
} from "@/constants";

export default function ContactPage() {
  const fullAddress = `${RESTAURANT_ADDRESS.street}, ${RESTAURANT_ADDRESS.street2}, ${RESTAURANT_ADDRESS.city}, ${RESTAURANT_ADDRESS.eircode}`;
  const googleMapsQuery = encodeURIComponent(fullAddress);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${googleMapsQuery}`;

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
            Get In Touch
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-cream mt-3 mb-4">
            Contact <span className="text-gold">Us</span>
          </h1>
          <p className="text-text-muted max-w-xl mx-auto">
            We&apos;d love to hear from you. Visit us, call us, or drop us a
            message.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-8"
          >
            {/* Address */}
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-dark-light/50 border border-primary-light/10">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-gold/10 flex items-center justify-center">
                <MapPin size={24} className="text-gold" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-cream mb-1">
                  Address
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {RESTAURANT_ADDRESS.street}
                  <br />
                  {RESTAURANT_ADDRESS.street2}
                  <br />
                  {RESTAURANT_ADDRESS.city}, {RESTAURANT_ADDRESS.county}
                  <br />
                  {RESTAURANT_ADDRESS.eircode}, {RESTAURANT_ADDRESS.country}
                </p>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-gold hover:text-gold-light text-sm font-medium mt-2 transition-colors"
                >
                  <Navigation size={14} />
                  Get Directions
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-dark-light/50 border border-primary-light/10">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-gold/10 flex items-center justify-center">
                <Phone size={24} className="text-gold" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-cream mb-1">
                  Phone
                </h3>
                {RESTAURANT_PHONE ? (
                  <a
                    href={`tel:${RESTAURANT_PHONE}`}
                    className="text-text-muted hover:text-gold text-sm transition-colors"
                  >
                    {RESTAURANT_PHONE}
                  </a>
                ) : (
                  <p className="text-text-muted/60 text-sm italic">
                    Phone number coming soon
                  </p>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-dark-light/50 border border-primary-light/10">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-gold/10 flex items-center justify-center">
                <Mail size={24} className="text-gold" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-cream mb-1">
                  Email
                </h3>
                {RESTAURANT_EMAIL ? (
                  <a
                    href={`mailto:${RESTAURANT_EMAIL}`}
                    className="text-text-muted hover:text-gold text-sm transition-colors"
                  >
                    {RESTAURANT_EMAIL}
                  </a>
                ) : (
                  <p className="text-text-muted/60 text-sm italic">
                    Email coming soon
                  </p>
                )}
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-dark-light/50 border border-primary-light/10">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-gold/10 flex items-center justify-center">
                <Clock size={24} className="text-gold" />
              </div>
              <div className="flex-1">
                <h3 className="font-heading text-lg font-semibold text-cream mb-3">
                  Opening Hours
                </h3>
                <div className="space-y-1.5">
                  {OPENING_HOURS.map((item) => (
                    <div
                      key={item.day}
                      className="flex justify-between text-sm"
                    >
                      <span className="text-text-muted">{item.day}</span>
                      <span className="text-cream/80">{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Parking */}
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-gold/5 border border-gold/20">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-gold/10 flex items-center justify-center">
                <Car size={24} className="text-gold" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-cream mb-1">
                  Parking
                </h3>
                <p className="text-text-muted text-sm">
                  {PARKING_INFO}
                </p>
                <p className="text-text-muted/60 text-xs mt-1">
                  Convenient parking right at our doorstep — no meters, no time
                  limits.
                </p>
              </div>
            </div>

            {/* Social Links */}
            {(SOCIAL_LINKS.facebook || SOCIAL_LINKS.instagram) && (
              <div className="flex gap-3">
                {SOCIAL_LINKS.facebook && (
                  <a
                    href={SOCIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-dark-light/50 border border-primary-light/10 flex items-center justify-center text-cream hover:bg-gold hover:text-dark transition-colors"
                    aria-label="Facebook"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                )}
                {SOCIAL_LINKS.instagram && (
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-dark-light/50 border border-primary-light/10 flex items-center justify-center text-cream hover:bg-gold hover:text-dark transition-colors"
                    aria-label="Instagram"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </a>
                )}
              </div>
            )}
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="sticky top-28 rounded-2xl overflow-hidden border border-primary-light/20 h-[600px]">
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2385.5!2d-8.999!3d53.275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTPCsDE2JzMwLjAiTiA4wrA1OSc1Ni40Ilc!5e0!3m2!1sen!2sie!4v1!5m2!1sen!2sie&q=${googleMapsQuery}`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${RESTAURANT_NAME} location on Google Maps`}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
