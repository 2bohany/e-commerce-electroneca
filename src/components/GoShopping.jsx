import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag } from "lucide-react";

function GoShopping() {
  return (
    <Link
      to="/shop"
      className="group relative flex h-full min-h-[220px] overflow-hidden rounded-3xl bg-ink-900 p-8 text-white shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)]"
    >
      <ShoppingBag className="absolute -bottom-6 -right-6 h-48 w-48 text-white/5 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
      <div className="relative flex flex-col">
        <span className="text-xs font-semibold uppercase tracking-wider text-brand-300">
          100+ products
        </span>
        <h3 className="mt-2 text-3xl font-extrabold tracking-tight">Explore the store</h3>
        <p className="mt-2 max-w-xs text-sm text-ink-300">
          Filter by category and price to find exactly what you need.
        </p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold">
          Start shopping
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export default GoShopping;
