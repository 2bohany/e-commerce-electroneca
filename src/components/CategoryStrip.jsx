import { Link } from "react-router-dom";
import {
  Battery,
  Camera,
  Gamepad2,
  HardDrive,
  Headphones,
  Laptop,
  Smartphone,
  Tv,
} from "lucide-react";
import { CATEGORIES } from "../lib/cart";

const ICONS = {
  "Laptops&Computers": Laptop,
  Smartphones: Smartphone,
  Headphones: Headphones,
  TV: Tv,
  "Gaming Accessories": Gamepad2,
  "SSD Hards and Graphic Cards": HardDrive,
  "Power Banks": Battery,
  Cameras: Camera,
};

function CategoryStrip() {
  return (
    <section className="container-page">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="eyebrow">Browse</p>
          <h2 className="section-title mt-1">Shop by category</h2>
        </div>
      </div>
      <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-4 sm:px-0 lg:grid-cols-8">
        {CATEGORIES.map(({ value, label }) => {
          const Icon = ICONS[value];
          return (
            <Link
              key={value}
              to={`/shop?category=${encodeURIComponent(value)}`}
              className="group flex w-28 shrink-0 flex-col items-center gap-3 rounded-2xl border border-ink-100 bg-white px-3 py-5 text-center transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[var(--shadow-card)] sm:w-auto"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink-50 text-ink-700 transition group-hover:bg-brand-600 group-hover:text-white">
                <Icon className="h-6 w-6" />
              </span>
              <span className="text-xs font-medium leading-4 text-ink-700">{label}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default CategoryStrip;
