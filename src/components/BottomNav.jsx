import { ClipboardList, Home, LayoutDashboard, ShoppingBag, Truck } from "lucide-react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";

const links = [
  { to: "/", label: "Shop", icon: Home },
  { to: "/checkout", label: "Cart", icon: ShoppingBag, cart: true },
  { to: "/tracking", label: "Track", icon: Truck },
  { to: "/admin", label: "Worker", icon: LayoutDashboard }
];

export default function BottomNav() {
  const { itemCount } = useCart();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-3xl px-4 safe-bottom">
      <div className="glass rounded-[1.75rem] border border-white/80 px-3 py-2 shadow-soft">
        <div className="grid grid-cols-4 gap-1">
          {links.map(({ to, label, icon: Icon, cart }) => (
            <NavLink key={to} to={to} className="relative">
              {({ isActive }) => (
                <motion.div
                  whileTap={{ scale: 0.94 }}
                  className={`relative flex h-14 flex-col items-center justify-center rounded-2xl text-xs font-semibold transition ${
                    isActive ? "bg-leaf-600 text-white shadow-lift" : "text-slate-500"
                  }`}
                >
                  {cart && itemCount > 0 && (
                    <span className="absolute right-4 top-2 grid min-h-5 min-w-5 place-items-center rounded-full bg-mango px-1 text-[10px] font-extrabold text-ink">
                      {itemCount}
                    </span>
                  )}
                  <Icon className="mb-1 h-5 w-5" />
                  <span>{label}</span>
                </motion.div>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
