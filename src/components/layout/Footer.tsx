import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import {
  RESTAURANT_NAME,
  RESTAURANT_ADDRESS,
  RESTAURANT_PHONE,
  RESTAURANT_EMAIL,
  OPENING_HOURS,
  SOCIAL_LINKS,
  NAV_LINKS,
} from "@/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark border-t border-primary-light/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold text-gold mb-4">
              {RESTAURANT_NAME}
            </h3>
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              Experience the finest authentic Indian and Himalayan cuisine in the
              heart of Galway. Fresh ingredients, traditional recipes, and warm
              hospitality.
            </p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.facebook && (
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-cream hover:bg-gold hover:text-dark transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
              )}
              {SOCIAL_LINKS.instagram && (
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-cream hover:bg-gold hover:text-dark transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-cream mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-muted hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-cream mb-4">
              <Clock size={16} className="inline mr-2 text-gold" />
              Opening Hours
            </h4>
            <ul className="space-y-2">
              {OPENING_HOURS.map((item) => (
                <li
                  key={item.day}
                  className="flex justify-between text-sm text-text-muted"
                >
                  <span>{item.day}</span>
                  <span className="text-cream/80">{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-cream mb-4">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-text-muted">
                <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
                <span>
                  {RESTAURANT_ADDRESS.street}
                  <br />
                  {RESTAURANT_ADDRESS.street2}
                  <br />
                  {RESTAURANT_ADDRESS.city}, {RESTAURANT_ADDRESS.eircode}
                </span>
              </li>
              {RESTAURANT_PHONE && (
                <li>
                  <a
                    href={`tel:${RESTAURANT_PHONE}`}
                    className="flex items-center gap-3 text-sm text-text-muted hover:text-gold transition-colors"
                  >
                    <Phone size={18} className="text-gold shrink-0" />
                    {RESTAURANT_PHONE}
                  </a>
                </li>
              )}
              {RESTAURANT_EMAIL && (
                <li>
                  <a
                    href={`mailto:${RESTAURANT_EMAIL}`}
                    className="flex items-center gap-3 text-sm text-text-muted hover:text-gold transition-colors"
                  >
                    <Mail size={18} className="text-gold shrink-0" />
                    {RESTAURANT_EMAIL}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-primary-light/20 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-xs">
            &copy; {currentYear} {RESTAURANT_NAME}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy-policy"
              className="text-text-muted hover:text-gold text-xs transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/cookie-policy"
              className="text-text-muted hover:text-gold text-xs transition-colors"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
