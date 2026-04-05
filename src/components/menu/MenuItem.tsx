import { Star } from "lucide-react";
import type { MenuItemData } from "@/data/menu";

interface MenuItemProps {
  item: MenuItemData;
}

export function MenuItem({ item }: MenuItemProps) {
  return (
    <div className="group flex gap-4 p-4 rounded-xl hover:bg-dark-light/50 transition-colors">
      <div className="flex-1 min-w-0">
        <div className="flex items-start gap-2 mb-1">
          <h3 className="font-heading text-lg font-semibold text-cream group-hover:text-gold transition-colors">
            {item.name}
          </h3>

          {/* Dietary badges */}
          <div className="flex gap-1 shrink-0 mt-1">
            {item.isVegetarian && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-green-900/30 text-green-400 border border-green-800/30">
                V
              </span>
            )}
            {item.isVegan && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-900/30 text-emerald-400 border border-emerald-800/30">
                VG
              </span>
            )}
            {item.isGlutenFree && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-900/30 text-amber-400 border border-amber-800/30">
                GF
              </span>
            )}
            {item.isChefRecommended && (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-gold/10 text-gold border border-gold/20">
                <Star size={10} className="fill-gold" />
              </span>
            )}
          </div>
        </div>

        <p className="text-text-muted text-sm leading-relaxed pr-4">
          {item.description}
        </p>

        {/* Spice level */}
        {item.spiceLevel > 0 && (
          <div className="flex items-center gap-1.5 mt-2">
            <span className="text-text-muted/60 text-xs">Spice:</span>
            <div className="flex gap-0.5">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full ${
                    i < item.spiceLevel
                      ? "bg-red-500"
                      : "bg-primary-light/30"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Price */}
      <div className="shrink-0">
        <span className="font-heading text-xl font-bold text-gold">
          &euro;{item.price.toFixed(2)}
        </span>
      </div>
    </div>
  );
}
