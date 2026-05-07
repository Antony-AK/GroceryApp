import { Minus, Plus, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";

export default function CartLineItem({ item }) {
  const { addItem, decreaseItem, removeItem } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -14 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 14 }}
      className="flex gap-3 rounded-[1.6rem] border border-slate-100 bg-white p-3 shadow-sm"
    >
      <img src={item.image} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-extrabold leading-snug text-ink">{item.name}</h3>
            <p className="text-xs font-semibold text-slate-400">{item.unit}</p>
          </div>
          <button
            onClick={() => removeItem(item.id)}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-rose-50 text-rose-500"
            aria-label={`Remove ${item.name}`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-extrabold text-ink">₹{item.price * item.quantity}</span>
          <div className="flex items-center rounded-full bg-leaf-50 p-1 text-leaf-700 ring-1 ring-leaf-100">
            <button onClick={() => decreaseItem(item.id)} className="grid h-8 w-8 place-items-center rounded-full" aria-label="Decrease">
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-7 text-center text-sm font-extrabold">{item.quantity}</span>
            <button onClick={() => addItem(item)} className="grid h-8 w-8 place-items-center rounded-full bg-leaf-600 text-white" aria-label="Increase">
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
