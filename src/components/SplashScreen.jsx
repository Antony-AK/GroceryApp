import { motion } from "framer-motion";

const floatingItems = [
  { label: "🍎", title: "Fresh fruit", x: -110, y: -72, delay: 0.2, size: 60 },
  { label: "🥬", title: "Greens", x: 100, y: -60, delay: 0.3, size: 54 },
  { label: "🛒", title: "Grocery basket", x: -90, y: 92, delay: 0.4, size: 66 },
  { label: "🚚", title: "Fast delivery", x: 110, y: 88, delay: 0.5, size: 52 }
];

export default function SplashScreen({ onComplete }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-center bg-gradient-to-br from-[#e7f7ec] via-[#f7f2e9] to-[#f5ffeb] px-4 py-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative mx-auto w-full max-w-xl overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/75 px-6 py-10 shadow-2xl shadow-emerald-200/30 backdrop-blur-xl sm:px-8 sm:py-12"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(107,194,111,0.16),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(252,211,157,0.22),_transparent_30%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-12 flex justify-center gap-4 opacity-60 sm:top-10">
          <div className="h-2 w-24 rounded-full bg-emerald-200 blur-xl" />
          <div className="h-2 w-16 rounded-full bg-amber-200 blur-xl" />
        </div>

        {floatingItems.map((item) => (
          <motion.div
            key={item.title}
            aria-hidden="true"
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: [0, -8, 0], opacity: [0, 1, 1] }}
            transition={{ duration: 2.8, delay: item.delay, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
            className="pointer-events-none absolute"
            style={{ left: `calc(50% + ${item.x}px)`, top: `calc(50% + ${item.y}px)` }}
          >
            <div className="grid h-16 w-16 place-items-center rounded-3xl bg-white/85 shadow-[0_15px_45px_rgba(15,23,42,0.08)] ring-1 ring-slate-100">
              <span className="text-2xl">{item.label}</span>
            </div>
          </motion.div>
        ))}

        <motion.div
          initial={{ y: 26, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.72, ease: "easeOut" }}
          className="relative flex flex-col items-center gap-4 text-center"
        >
          <div className="flex items-center justify-center gap-3 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold uppercase tracking-[0.32em] text-emerald-700 shadow-sm shadow-emerald-100/70">
            Fresh market launch
          </div>
          <motion.h1
            initial={{ scale: 0.92, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: "anticipate" }}
            className="max-w-[16rem] text-4xl font-black leading-[1.05] text-slate-900 sm:max-w-none sm:text-5xl"
          >
            Abu Hanifa Super Market
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: "easeOut" }}
            className="max-w-xl text-sm font-semibold leading-7 text-slate-600 sm:text-base"
          >
            Fresh groceries delivered faster.
          </motion.p>
        </motion.div>

        <div className="mt-10 space-y-4">
          <motion.div
            initial={{ width: "12%", opacity: 0.36 }}
            animate={{ width: ["12%", "72%", "100%"], opacity: [0.36, 0.74, 1] }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
            className="h-2 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(34,197,94,0.16)]"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1] }}
            transition={{ duration: 1.2, delay: 1.5, ease: "easeOut" }}
            className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500"
          >
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.18)]" />
            Launching your grocery experience
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.1, ease: "easeOut" }}
          className="mt-10 rounded-[2rem] border border-slate-200 bg-slate-950/5 px-4 py-4 text-center text-sm text-slate-700 shadow-sm"
        >
          <p className="font-medium">Designed to feel premium, fast, and polished for modern grocery delivery.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 3 }}
          onAnimationComplete={() => {
            if (onComplete) onComplete();
          }}
        />
      </motion.div>
    </motion.div>
  );
}
