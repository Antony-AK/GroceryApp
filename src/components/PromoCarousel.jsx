import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { promos } from "../data/products";

export default function PromoCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % promos.length), 4200);
    return () => window.clearInterval(timer);
  }, []);

  const promo = promos[active];

  return (
    <section className="overflow-hidden rounded-[2rem] bg-white shadow-soft">
      <motion.div
        key={promo.id}
        initial={{ opacity: 0, x: 28 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45 }}
        className={`relative min-h-[12.5rem] overflow-hidden bg-gradient-to-br ${promo.gradient} p-5 text-white`}
      >
        <img
          src={promo.image}
          alt=""
          className="absolute bottom-0 right-0 h-full w-1/2 object-cover opacity-85 [mask-image:linear-gradient(to_left,black,transparent)]"
        />
        <div className="relative max-w-[68%]">
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">Express grocery</span>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight">{promo.title}</h1>
          <p className="mt-2 text-sm font-medium text-white/85">{promo.subtitle}</p>
        </div>
      </motion.div>
      <div className="-mt-6 flex justify-center gap-2 pb-4">
        {promos.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setActive(index)}
            className={`relative h-2 rounded-full transition-all ${active === index ? "w-8 bg-white" : "w-2 bg-white/55"}`}
            aria-label={`Show ${item.title}`}
          />
        ))}
      </div>
    </section>
  );
}
