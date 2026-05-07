import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Routes, Route, useLocation } from "react-router-dom";
import BottomNav from "./components/BottomNav";
import FloatingCartButton from "./components/FloatingCartButton";
import GSAPIntro from "./components/GSAPIntro";
import Toast from "./components/Toast";
import AdminDashboard from "./pages/AdminDashboard";
import Checkout from "./pages/Checkout";
import Home from "./pages/Home";
import Tracking from "./pages/Tracking";

export default function App() {
  const location = useLocation();
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="app-shell">
      <AnimatePresence mode="wait">
        {showSplash ? (
          <GSAPIntro key="intro" onComplete={() => setShowSplash(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <main className="mx-auto min-h-screen w-full max-w-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={location.pathname}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  <Routes location={location}>
                    <Route path="/" element={<Home />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/admin" element={<AdminDashboard />} />
                    <Route path="/tracking" element={<Tracking />} />
                    <Route path="/tracking/:orderId" element={<Tracking />} />
                  </Routes>
                </motion.div>
              </AnimatePresence>
            </main>
            <FloatingCartButton />
            <BottomNav />
            <Toast />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
