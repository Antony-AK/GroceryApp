import { useEffect, useMemo, useState } from "react";
import { Bell, MapPin, Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import CategoryRail from "../components/CategoryRail";
import ProductCard from "../components/ProductCard";
import PromoCarousel from "../components/PromoCarousel";
import SectionHeader from "../components/SectionHeader";
import SkeletonGrid from "../components/SkeletonGrid";
import { products } from "../data/products";

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory ? product.category === activeCategory : true;
      return matchesSearch && matchesCategory;
    });
  }, [activeCategory, search]);

  const popular = useMemo(() => products.filter((product) => product.rating >= 4.7).slice(0, 6), []);

  return (
    <div className="px-4 pb-4 pt-5 sm:px-6">
      <header className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="flex items-center gap-1 text-xs font-bold uppercase tracking-[0.16em] text-leaf-600">
            <MapPin className="h-3.5 w-3.5" />
            Delivering to
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-ink">Home, Indiranagar</h1>
        </div>
        <motion.button
          whileTap={{ scale: 0.94 }}
          className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-ink shadow-sm"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
        </motion.button>
      </header>

      <div className="sticky top-0 z-20 -mx-4 bg-gradient-to-b from-[#f7fff9] via-[#f7fff9] to-transparent px-4 pb-3 pt-1 sm:-mx-6 sm:px-6">
        <div className="flex items-center gap-2 rounded-3xl border border-white bg-white px-4 py-3 shadow-sm">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search fruits, milk, snacks"
            className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-ink outline-none placeholder:text-slate-400"
          />
          <button className="grid h-9 w-9 place-items-center rounded-2xl bg-leaf-50 text-leaf-700" aria-label="Filters">
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>

      <PromoCarousel />

      <section className="mt-7">
        <SectionHeader eyebrow="Shop by aisle" title="Categories" />
        <CategoryRail activeCategory={activeCategory} onChange={setActiveCategory} />
      </section>

      {!search && !activeCategory && (
        <section className="mt-7">
          <SectionHeader
            eyebrow="Fast moving"
            title="Popular now"
            action={
              <span className="flex items-center gap-1 rounded-full bg-mango/20 px-3 py-1.5 text-xs font-extrabold text-amber-700">
                <Sparkles className="h-3.5 w-3.5" />
                Trending
              </span>
            }
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {popular.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-7">
        <SectionHeader eyebrow={activeCategory || "All fresh picks"} title={search ? "Search results" : "Grocery shelf"} />
        {loading ? (
          <SkeletonGrid />
        ) : filteredProducts.length ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] bg-white p-8 text-center shadow-sm">
            <p className="font-extrabold text-ink">No products found</p>
            <p className="mt-2 text-sm text-slate-500">Try another category or search term.</p>
          </div>
        )}
      </section>
    </div>
  );
}
