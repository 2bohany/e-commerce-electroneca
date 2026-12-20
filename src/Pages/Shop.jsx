import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, SlidersHorizontal, X } from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Products from "../components/Products";
import SideFilter, { PRICE_MAX, PRICE_MIN } from "../components/SideFilter";
import { categoryLabel, unitPrice } from "../lib/cart";

const SORTS = {
  featured: { label: "Featured", fn: () => 0 },
  "price-asc": { label: "Price: low to high", fn: (a, b) => unitPrice(a) - unitPrice(b) },
  "price-desc": { label: "Price: high to low", fn: (a, b) => unitPrice(b) - unitPrice(a) },
  rating: { label: "Top rated", fn: (a, b) => b.rating.rate - a.rating.rate },
  popular: { label: "Most reviewed", fn: (a, b) => b.rating.count - a.rating.count },
};

const defaultFilters = (category = "") => ({
  category,
  min: PRICE_MIN,
  max: PRICE_MAX,
  inStock: false,
});

function Shop({ allProducts, cart, setCart, wishlist, setWishlist }) {
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState(() => defaultFilters(params.get("category") || ""));
  const [sort, setSort] = useState("featured");
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Keep ?category= in sync so links from Home / footer land pre-filtered.
  useEffect(() => {
    const fromUrl = params.get("category") || "";
    setFilters((f) => (f.category === fromUrl ? f : { ...f, category: fromUrl }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.get("category")]);

  const setFiltersAndUrl = (updater) => {
    setFilters((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      if (next.category !== prev.category) {
        setParams(next.category ? { category: next.category } : {}, { replace: true });
      }
      return next;
    });
  };

  const reset = () => setFiltersAndUrl(defaultFilters());

  const counts = useMemo(() => {
    const c = { __all: allProducts.length };
    allProducts.forEach((p) => (c[p.category] = (c[p.category] || 0) + 1));
    return c;
  }, [allProducts]);

  const visible = useMemo(() => {
    const list = allProducts.filter((p) => {
      const price = unitPrice(p);
      if (filters.category && p.category !== filters.category) return false;
      if (price < filters.min || price > filters.max) return false;
      if (filters.inStock && !p.quantity) return false;
      return true;
    });
    return [...list].sort(SORTS[sort].fn);
  }, [allProducts, filters, sort]);

  const activeChips = [
    filters.category && { key: "category", label: categoryLabel(filters.category), clear: { category: "" } },
    (filters.min !== PRICE_MIN || filters.max !== PRICE_MAX) && {
      key: "price",
      label: `$${filters.min} – $${filters.max}`,
      clear: { min: PRICE_MIN, max: PRICE_MAX },
    },
    filters.inStock && { key: "stock", label: "In stock", clear: { inStock: false } },
  ].filter(Boolean);

  const filterPanel = (
    <SideFilter filters={filters} setFilters={setFiltersAndUrl} counts={counts} onReset={reset} />
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar cart={cart} setCart={setCart} wishlist={wishlist} setWishlist={setWishlist} />

      <div className="border-b border-ink-100 bg-white">
        <div className="container-page py-8">
          <nav className="flex items-center gap-1.5 text-xs text-ink-400" aria-label="Breadcrumb">
            <Link to="/home" className="hover:text-ink-700">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-ink-700">Shop</span>
            {filters.category && (
              <>
                <ChevronRight className="h-3 w-3" />
                <span className="text-ink-700">{categoryLabel(filters.category)}</span>
              </>
            )}
          </nav>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink-900">
            {filters.category ? categoryLabel(filters.category) : "All products"}
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Genuine products with warranty and fast delivery.
          </p>
        </div>
      </div>

      <main className="container-page flex-1 py-8 lg:py-10">
        <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-10">
          <aside className="hidden lg:block">
            <div className="sticky top-32 rounded-2xl border border-ink-100 bg-white p-5">
              {filterPanel}
            </div>
          </aside>

          <section>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button onClick={() => setDrawerOpen(true)} className="btn-line py-2 lg:hidden">
                  <SlidersHorizontal className="h-4 w-4" /> Filters
                  {activeChips.length > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] text-white">
                      {activeChips.length}
                    </span>
                  )}
                </button>
                <p className="text-sm text-ink-500">
                  <span className="font-semibold text-ink-900">{visible.length}</span>{" "}
                  {visible.length === 1 ? "product" : "products"}
                </p>
              </div>
              <label className="flex items-center gap-2 text-sm text-ink-500">
                <span className="hidden sm:inline">Sort by</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="field w-auto cursor-pointer py-2 pr-8 font-medium"
                >
                  {Object.entries(SORTS).map(([value, { label }]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </label>
            </div>

            {activeChips.length > 0 && (
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    onClick={() => setFiltersAndUrl((f) => ({ ...f, ...chip.clear }))}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-medium text-ink-700 transition hover:border-brand-300 hover:text-brand-700 cursor-pointer"
                  >
                    {chip.label} <X className="h-3 w-3" />
                  </button>
                ))}
                <button onClick={reset} className="text-xs font-medium text-brand-600 hover:underline cursor-pointer">
                  Clear all
                </button>
              </div>
            )}

            <Products
              setCart={setCart}
              products={visible}
              displayedProductsCount={visible.length}
              wishlist={wishlist}
              setWishlist={setWishlist}
              onResetFilters={reset}
            />
          </section>
        </div>
      </main>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col bg-white shadow-[var(--shadow-pop)]"
            >
              <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
                <span className="font-semibold">Filters</span>
                <button onClick={() => setDrawerOpen(false)} className="icon-btn text-ink-500 hover:bg-ink-50" aria-label="Close filters">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="scrollbar-thin flex-1 overflow-y-auto p-5">{filterPanel}</div>
              <div className="border-t border-ink-100 p-4">
                <button onClick={() => setDrawerOpen(false)} className="btn-brand w-full py-3">
                  Show {visible.length} results
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default Shop;
