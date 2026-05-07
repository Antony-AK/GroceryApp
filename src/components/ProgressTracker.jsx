import { Check, PackageCheck } from "lucide-react";
import { motion } from "framer-motion";
import { orderStatuses } from "../data/products";

export default function ProgressTracker({ status }) {
  const activeIndex = Math.max(orderStatuses.indexOf(status), 0);

  return (
    <div className="rounded-[2rem] bg-white p-5 shadow-soft">
      <div className="relative">
        <div className="absolute left-[1.15rem] top-5 h-[calc(100%-2.5rem)] w-1 rounded-full bg-slate-100" />
        <motion.div
          className="absolute left-[1.15rem] top-5 w-1 rounded-full bg-leaf-600"
          animate={{ height: `${(activeIndex / (orderStatuses.length - 1)) * 100}%` }}
          transition={{ type: "spring", stiffness: 80, damping: 18 }}
        />
        <div className="space-y-6">
          {orderStatuses.map((step, index) => {
            const done = index <= activeIndex;
            return (
              <div key={step} className="relative flex items-center gap-4">
                <motion.div
                  animate={{ scale: done ? 1 : 0.92 }}
                  className={`z-10 grid h-10 w-10 place-items-center rounded-2xl ${
                    done ? "bg-leaf-600 text-white shadow-lift" : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {index === activeIndex && step !== "Delivered" ? <PackageCheck className="h-5 w-5" /> : <Check className="h-5 w-5" />}
                </motion.div>
                <div>
                  <p className={`font-extrabold ${done ? "text-ink" : "text-slate-400"}`}>{step}</p>
                  <p className="text-sm text-slate-500">
                    {done ? "Updated in realtime" : "Coming up soon"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
