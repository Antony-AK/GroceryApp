import { Minus, Plus, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { items, addItem, decreaseItem } = useCart();
  const quantity = items[product.id]?.quantity ?? 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="rounded-[1.75rem] border border-slate-100 bg-white p-3 shadow-[0_12px_30px_rgba(15,23,42,0.06)]"
    >
      <div className="relative aspect-square overflow-hidden rounded-[1.35rem] bg-slate-50">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[11px] font-bold text-ink shadow-sm">
          <Star className="h-3 w-3 fill-mango text-mango" />
          {product.rating}
        </div>
      </div>
      <div className="mt-3 min-h-[5.7rem]">
        <p className="text-xs font-semibold text-slate-400">{product.unit}</p>
        <h3 className="mt-1 line-clamp-2 text-sm font-extrabold leading-snug text-ink">{product.name}</h3>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-lg font-extrabold text-ink">₹{product.price}</span>
          {quantity > 0 ? (
            <div className="flex items-center rounded-full bg-leaf-600 p-1 text-white shadow-lift">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => decreaseItem(product.id)}
                className="grid h-8 w-8 place-items-center rounded-full"
                aria-label={`Decrease ${product.name}`}
              >
                <Minus className="h-4 w-4" />
              </motion.button>
              <span className="w-7 text-center text-sm font-extrabold">{quantity}</span>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => addItem(product)}
                className="grid h-8 w-8 place-items-center rounded-full bg-white text-leaf-600"
                aria-label={`Increase ${product.name}`}
              >
                <Plus className="h-4 w-4" />
              </motion.button>
            </div>
          ) : (
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => addItem(product)}
              className="rounded-full bg-leaf-50 px-4 py-2 text-sm font-extrabold text-leaf-700 ring-1 ring-leaf-100 transition hover:bg-leaf-600 hover:text-white"
            >
              Add
            </motion.button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
