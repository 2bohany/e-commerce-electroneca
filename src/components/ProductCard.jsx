import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import Stars from "./Stars";
import {
  categoryLabel,
  discountPercent,
  formatPrice,
  hasDiscount,
  unitPrice,
} from "../lib/cart";

function ProductCard({ product, onAddToCart, onToggleWishlist, isWishlisted }) {
  const outOfStock = !product.quantity;
  const pct = discountPercent(product);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
      <Link
        to={`/product/${product.id}`}
        className="relative block aspect-square overflow-hidden bg-ink-50"
        aria-label={product.title}
      >
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain p-6 mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {pct > 0 && (
            <span className="badge-pill bg-brand-600 text-white">-{pct}%</span>
          )}
          {product.bestseller && (
            <span className="badge-pill bg-amber-400 text-ink-900">Best seller</span>
          )}
          {outOfStock && (
            <span className="badge-pill bg-ink-900 text-white">Sold out</span>
          )}
        </div>
      </Link>

      {onToggleWishlist && (
        <button
          type="button"
          onClick={() => onToggleWishlist(product)}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={isWishlisted}
          className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:scale-110 cursor-pointer ${
            isWishlisted ? "text-brand-600" : "text-ink-400 hover:text-brand-600"
          }`}
        >
          <Heart className="h-[18px] w-[18px]" fill={isWishlisted ? "currentColor" : "none"} />
        </button>
      )}

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">
          {categoryLabel(product.category)}
        </p>
        <Link
          to={`/product/${product.id}`}
          className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-5 text-ink-900 transition-colors hover:text-brand-600"
        >
          {product.title}
        </Link>

        <div className="mt-2 flex items-center gap-1.5 text-xs text-ink-400">
          <Stars value={product.rating?.rate} size={13} />
          <span className="font-medium text-ink-600">{product.rating?.rate}</span>
          <span>({product.rating?.count})</span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div className="flex flex-col">
            {hasDiscount(product) && (
              <span className="text-xs text-ink-400 line-through">
                {formatPrice(product.price)}
              </span>
            )}
            <span className="text-lg font-bold tracking-tight text-ink-900">
              {formatPrice(unitPrice(product))}
            </span>
          </div>
          <button
            type="button"
            disabled={outOfStock}
            onClick={() => onAddToCart(product)}
            className="btn-brand h-10 w-10 shrink-0 !p-0 sm:w-auto sm:!px-3.5"
            aria-label={`Add ${product.title} to cart`}
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
