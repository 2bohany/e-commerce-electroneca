import { Headphones, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const items = [
  { icon: Truck, title: "Free shipping", text: "On orders over $1,000" },
  { icon: RotateCcw, title: "30-day returns", text: "No questions asked" },
  { icon: ShieldCheck, title: "Secure payment", text: "256-bit SSL encryption" },
  { icon: Headphones, title: "24/7 support", text: "Real people, fast replies" },
];

function TrustBar() {
  return (
    <section className="container-page">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-100 bg-ink-100 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-3 bg-white p-4 sm:p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink-900">{title}</p>
              <p className="truncate text-xs text-ink-400">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TrustBar;
