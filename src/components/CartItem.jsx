import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import { categoryLabel, formatPrice, hasDiscount, lineTotal, unitPrice } from "../lib/cart";

function CartItem({ item, onQuantityChange, onRemove }) {
  const atMax = item.counter >= item.quantity;

  return (
    <li className="flex gap-4 py-5 first:pt-0 last:pb-0 sm:gap-5">
      <Link
        to={`/product/${item.id}`}
        className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-ink-50 p-2 sm:h-28 sm:w-28"
      >
        <img src={item.image} alt={item.title} className="max-h-full object-contain mix-blend-multiply" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-ink-400">{categoryLabel(item.category)}</p>
            <Link
              to={`/product/${item.id}`}
              className="mt-0.5 line-clamp-2 text-sm font-semibold text-ink-900 hover:text-brand-600 sm:text-base"
            >
              {item.title}
            </Link>
          </div>
          <p className="shrink-0 text-base font-bold text-ink-900">{formatPrice(lineTotal(item))}</p>
        </div>

        <p className="mt-1 text-sm text-ink-500">
          {formatPrice(unitPrice(item))} each
          {hasDiscount(item) && (
            <span className="ml-2 text-xs text-ink-300 line-through">{formatPrice(item.price)}</span>
          )}
        </p>

        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-9 items-center rounded-lg border border-ink-200 bg-white">
              <button
                className="flex h-full w-9 items-center justify-center text-ink-500 hover:text-ink-900 disabled:opacity-30 cursor-pointer"
                onClick={() => onQuantityChange(item.id, -1)}
                disabled={item.counter <= 1}
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-semibold tabular-nums">{item.counter}</span>
              <button
                className="flex h-full w-9 items-center justify-center text-ink-500 hover:text-ink-900 disabled:opacity-30 cursor-pointer"
                onClick={() => onQuantityChange(item.id, 1)}
                disabled={atMax}
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            {atMax && <span className="hidden text-xs text-amber-600 sm:inline">Max stock reached</span>}
          </div>
          <button
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-ink-400 transition hover:bg-red-50 hover:text-red-600 cursor-pointer"
            onClick={() => onRemove(item.id)}
          >
            <Trash2 className="h-4 w-4" />
            <span className="hidden sm:inline">Remove</span>
          </button>
        </div>
      </div>
    </li>
  );
}

export default CartItem;
