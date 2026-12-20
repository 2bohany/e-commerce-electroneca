import { Link } from "react-router-dom";
import { ArrowRight, BadgePercent } from "lucide-react";

function OffersAndShop() {
  return (
    <Link
      to="/offers"
      className="group relative flex h-full min-h-[220px] overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-8 text-white shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)]"
    >
      <BadgePercent className="absolute -bottom-6 -right-6 h-48 w-48 text-white/10 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
      <div className="relative flex flex-col">
        <span className="text-xs font-semibold uppercase tracking-wider text-brand-100">
          Limited time
        </span>
        <h3 className="mt-2 text-3xl font-extrabold tracking-tight">Up to 25% off</h3>
        <p className="mt-2 max-w-xs text-sm text-brand-100">
          Hand-picked deals on laptops, phones and accessories.
        </p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold">
          Shop deals
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export default OffersAndShop;
