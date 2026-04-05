import { MenuItem } from "./MenuItem";
import type { MenuCategoryData } from "@/data/menu";

interface MenuCategoryProps {
  category: MenuCategoryData;
}

export function MenuCategory({ category }: MenuCategoryProps) {
  return (
    <section id={category.slug} className="scroll-mt-32">
      {/* Category header */}
      <div className="flex items-center gap-4 mb-6">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-cream whitespace-nowrap">
          {category.name}
        </h2>
        <div className="flex-1 h-px bg-gradient-to-r from-gold/40 to-transparent" />
      </div>

      {/* Items */}
      <div className="divide-y divide-primary-light/10">
        {category.items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
