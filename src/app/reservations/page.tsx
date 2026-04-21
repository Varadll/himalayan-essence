"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Clock, Users, CheckCircle, AlertCircle } from "lucide-react";

const TIME_SLOTS = [
  "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
  "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM",
  "9:00 PM", "9:30 PM",
];

const PARTY_SIZES = Array.from({ length: 10 }, (_, i) => i + 1);

type FormState = "idle" | "loading" | "success" | "error";

export default function ReservationsPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    partySize: "2",
    specialRequests: "",
  });
  const [state, setState] = useState<FormState>("idle");
  const [bookingRef, setBookingRef] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const today = new Date().toISOString().split("T")[0];

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, partySize: Number(form.partySize) }),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Something went wrong.");
        setState("error");
        return;
      }

      setBookingRef(data.bookingRef);
      setState("success");
    } catch {
      setErrorMsg("Network error. Please try again.");
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="min-h-screen pt-28 pb-20 bg-background flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full mx-auto px-4 text-center"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold/10 flex items-center justify-center">
            <CheckCircle size={40} className="text-gold" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-cream mb-3">
            Booking Received!
          </h1>
          <p className="text-text-muted mb-4 leading-relaxed">
            Thank you, <span className="text-cream font-medium">{form.name}</span>. We&apos;ve received your reservation request and will confirm shortly.
          </p>
          <div className="bg-dark-light/60 border border-gold/20 rounded-2xl p-6 mb-8 text-left space-y-3">
            <div className="flex justify-between">
              <span className="text-text-muted text-sm">Booking Ref</span>
              <span className="text-gold font-mono font-semibold">#{bookingRef}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted text-sm">Date</span>
              <span className="text-cream text-sm">{new Date(form.date).toLocaleDateString("en-IE", { weekday: "short", day: "numeric", month: "long" })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted text-sm">Time</span>
              <span className="text-cream text-sm">{form.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted text-sm">Party Size</span>
              <span className="text-cream text-sm">{form.partySize} {Number(form.partySize) === 1 ? "guest" : "guests"}</span>
            </div>
          </div>
          <p className="text-text-muted text-sm">
            A confirmation has been sent to <span className="text-cream">{form.email}</span>
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
            Book a Table
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-cream mt-3 mb-4">
            Reserve Your <span className="text-gold">Experience</span>
          </h1>
          <p className="text-text-muted max-w-lg mx-auto">
            Join us for an unforgettable evening of authentic Himalayan cuisine.
            We&apos;ll confirm your booking within a few hours.
          </p>
        </motion.div>

        {/* Info chips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {[
            { icon: CalendarDays, text: "Opening May 2026" },
            { icon: Clock, text: "5:00 PM – 10:00 PM" },
            { icon: Users, text: "Up to 10 guests" },
          ].map(({ icon: Icon, text }) => (
            <span
              key={text}
              className="inline-flex items-center gap-2 bg-dark-light/50 border border-primary-light/10 text-text-muted text-xs px-4 py-2 rounded-full"
            >
              <Icon size={14} className="text-gold" />
              {text}
            </span>
          ))}
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          onSubmit={handleSubmit}
          className="bg-dark-light/40 border border-primary-light/10 rounded-3xl p-8 sm:p-10 space-y-6"
        >
          {/* Name + Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-cream/80 mb-2">
                Full Name <span className="text-gold">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full bg-dark/60 border border-primary-light/20 focus:border-gold/50 text-cream placeholder:text-text-muted/50 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-cream/80 mb-2">
                Phone <span className="text-gold">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="+353 xx xxx xxxx"
                className="w-full bg-dark/60 border border-primary-light/20 focus:border-gold/50 text-cream placeholder:text-text-muted/50 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-cream/80 mb-2">
              Email Address <span className="text-gold">*</span>
            </label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full bg-dark/60 border border-primary-light/20 focus:border-gold/50 text-cream placeholder:text-text-muted/50 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
            />
          </div>

          {/* Date + Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-cream/80 mb-2">
                Date <span className="text-gold">*</span>
              </label>
              <input
                type="date"
                name="date"
                required
                min={today}
                value={form.date}
                onChange={handleChange}
                className="w-full bg-dark/60 border border-primary-light/20 focus:border-gold/50 text-cream rounded-xl px-4 py-3 text-sm outline-none transition-colors [color-scheme:dark]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-cream/80 mb-2">
                Time <span className="text-gold">*</span>
              </label>
              <select
                name="time"
                required
                value={form.time}
                onChange={handleChange}
                className="w-full bg-dark/60 border border-primary-light/20 focus:border-gold/50 text-cream rounded-xl px-4 py-3 text-sm outline-none transition-colors"
              >
                <option value="" disabled>Select time</option>
                {TIME_SLOTS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Party Size */}
          <div>
            <label className="block text-sm font-medium text-cream/80 mb-2">
              Party Size <span className="text-gold">*</span>
            </label>
            <select
              name="partySize"
              required
              value={form.partySize}
              onChange={handleChange}
              className="w-full bg-dark/60 border border-primary-light/20 focus:border-gold/50 text-cream rounded-xl px-4 py-3 text-sm outline-none transition-colors"
            >
              {PARTY_SIZES.map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "guest" : "guests"}
                </option>
              ))}
            </select>
          </div>

          {/* Special Requests */}
          <div>
            <label className="block text-sm font-medium text-cream/80 mb-2">
              Special Requests <span className="text-text-muted/50 font-normal">(optional)</span>
            </label>
            <textarea
              name="specialRequests"
              rows={3}
              value={form.specialRequests}
              onChange={handleChange}
              placeholder="Allergies, dietary requirements, celebrations..."
              className="w-full bg-dark/60 border border-primary-light/20 focus:border-gold/50 text-cream placeholder:text-text-muted/50 rounded-xl px-4 py-3 text-sm outline-none transition-colors resize-none"
            />
          </div>

          {/* Error */}
          {state === "error" && (
            <div className="flex items-center gap-2 text-red-400 text-sm bg-red-950/30 border border-red-900/40 rounded-xl px-4 py-3">
              <AlertCircle size={16} className="shrink-0" />
              {errorMsg}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={state === "loading"}
            className="w-full bg-gold hover:bg-gold-light disabled:opacity-60 disabled:cursor-not-allowed text-dark font-semibold py-4 rounded-xl text-base transition-all hover:shadow-lg hover:shadow-gold/20"
          >
            {state === "loading" ? "Sending Request…" : "Request Reservation"}
          </button>

          <p className="text-center text-text-muted/60 text-xs">
            Reservations are subject to availability. We&apos;ll confirm by phone or email within a few hours.
          </p>
        </motion.form>
      </div>
    </div>
  );
}
