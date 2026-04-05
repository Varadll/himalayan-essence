"use client";

import { motion } from "framer-motion";
import type { MenuType } from "@/data/menu";

interface MenuTabsProps {
  activeTab: MenuType;
  onTabChange: (tab: MenuType) => void;
}

export function MenuTabs({ activeTab, onTabChange }: MenuTabsProps) {
  const tabs: { id: MenuType; label: string }[] = [
    { id: "delivery", label: "Delivery / Takeaway" },
    { id: "dine_in", label: "Dine-In Menu" },
  ];

  return (
    <div className="flex justify-center mb-12">
      <div className="inline-flex bg-dark-light/50 border border-primary-light/20 rounded-xl p-1.5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`relative px-6 py-3 rounded-lg text-sm font-semibold transition-colors ${
              activeTab === tab.id
                ? "text-dark"
                : "text-text-muted hover:text-cream"
            }`}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="menuTab"
                className="absolute inset-0 bg-gold rounded-lg"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
