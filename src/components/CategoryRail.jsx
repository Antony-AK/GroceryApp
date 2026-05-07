import { Apple, Carrot, Coffee, Cookie, Milk, SprayCan } from "lucide-react";
import { motion } from "framer-motion";
import { categories } from "../data/products";

const icons = { Apple, Carrot, Milk, Coffee, Cookie, SprayCan };

export default function CategoryRail({ activeCategory, onChange }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
      <CategoryButton active={!activeCategory} onClick={() => onChange("")} label="All" Icon={Apple} color="from-leaf-100 to-yellow-100" />
      {categories.map((category) => {
        const Icon = icons[category.icon];
        return (
          <CategoryButton
            key={category.name}
            active={activeCategory === category.name}
            onClick={() => onChange(category.name)}
            label={category.name}
            Icon={Icon}
            color={category.color}
          />
        );
      })}
    </div>
  );
}

function CategoryButton({ active, onClick, label, Icon, color }) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`flex min-w-[5.4rem] flex-col items-center gap-2 rounded-3xl border px-3 py-3 text-sm font-bold transition ${
        active ? "border-leaf-500 bg-leaf-600 text-white shadow-lift" : "border-white bg-white text-slate-600 shadow-sm"
      }`}
    >
      <span className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${active ? "from-white/25 to-white/10" : color}`}>
        <Icon className="h-5 w-5" />
      </span>
      <span>{label}</span>
    </motion.button>
  );
}
