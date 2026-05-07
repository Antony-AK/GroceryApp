import { AnimatePresence, motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function FloatingCartButton() {
  const { itemCount, subtotal } = useCart();

  return (
    <AnimatePresence>
      {itemCount > 0 && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          className="fixed bottom-24 left-4 right-4 z-30 mx-auto max-w-md"
        >
          <Link
            to="/checkout"
            className="flex items-center justify-between rounded-3xl bg-ink px-5 py-4 text-white shadow-soft"
          >
            <span className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/12">
                <ShoppingCart className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold">{itemCount} items</span>
                <span className="text-xs text-white/70">Ready for checkout</span>
              </span>
            </span>
            <span className="text-lg font-extrabold">₹{subtotal}</span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
