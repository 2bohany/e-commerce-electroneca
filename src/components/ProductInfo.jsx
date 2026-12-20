import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Check,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Zap,
} from "lucide-react";
import { FaCcVisa, FaCcMastercard, FaCcPaypal, FaApplePay, FaGooglePay } from "react-icons/fa";
import { UserContext } from "../Pages/User";
import LoginModal from "./LoginModal";
import Stars from "./Stars";
import { useToast } from "./Toast";
import {
  addItem,
  categoryLabel,
  discountPercent,
  formatPrice,
  hasDiscount,
  setItemQty,
  unitPrice,
} from "../lib/cart";

const ProductInfo = ({ product, quantity, setQuantity, setCart, wishlist = [], setWishlist }) => {
  const navigate = useNavigate();
  const { notify } = useToast();
  const { isLoggedIn } = useContext(UserContext);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const outOfStock = !product.quantity;
  const lowStock = product.quantity > 0 && product.quantity <= 10;
  const isWishlisted = wishlist.some((p) => p.id === product.id);
  const pct = discountPercent(product);

  const requireLogin = (action) => (isLoggedIn ? action() : setShowLoginModal(true));
  const clampQty = (n) => Math.max(1, Math.min(n, product.quantity || 1));

  const handleAddToCart = () => {
    setCart((prev) => addItem(prev, product, quantity));
    notify(`Added ${quantity} × ${product.title} to cart`, {
      action: { to: "/cart", label: "View cart" },
    });
  };

  const handleBuyNow = () => {
    setCart((prev) => {
      const exists = prev.some((i) => i.id === product.id);
      return exists ? setItemQty(prev, product.id, quantity) : addItem(prev, product, quantity);
    });
    navigate("/checkout");
  };

  const handleWishlist = () => {
    setWishlist((prev) =>
      isWishlisted ? prev.filter((p) => p.id !== product.id) : [...prev, product]
    );
    notify(isWishlisted ? "Removed from wishlist" : "Saved to wishlist", {
      type: isWishlisted ? "info" : "success",
    });
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: product.title, url });
      else {
        await navigator.clipboard.writeText(url);
        notify("Link copied to clipboard", { type: "info" });
      }
    } catch {
      /* user cancelled */
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
      {showLoginModal && !isLoggedIn && <LoginModal setIsOpen={setShowLoginModal} />}

      {/* Media */}
      <div className="relative">
        <div className="sticky top-32 flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-ink-100 bg-gradient-to-br from-white to-ink-50 p-10">
          <img
            src={product.image || "/favicon.svg"}
            alt={product.title}
            className="max-h-full w-full object-contain mix-blend-multiply"
          />
          {pct > 0 && (
            <span className="badge-pill absolute left-5 top-5 bg-brand-600 px-3 py-1.5 text-sm text-white">
              Save {pct}%
            </span>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-col">
        <span className="eyebrow">{categoryLabel(product.category)}</span>
        <h1 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-ink-900 sm:text-3xl">
          {product.title}
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <Stars value={product.rating?.rate} size={16} />
          <span className="font-semibold text-ink-900">{product.rating?.rate}</span>
          <span className="text-ink-400">({product.rating?.count} reviews)</span>
          <span className="h-4 w-px bg-ink-200" />
          {outOfStock ? (
            <span className="font-medium text-red-600">Out of stock</span>
          ) : (
            <span className="inline-flex items-center gap-1 font-medium text-emerald-600">
              <Check className="h-4 w-4" /> In stock
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-end gap-3">
          <span className="text-4xl font-extrabold tracking-tight text-ink-900">
            {formatPrice(unitPrice(product))}
          </span>
          {hasDiscount(product) && (
            <>
              <span className="pb-1 text-lg text-ink-400 line-through">
                {formatPrice(product.price)}
              </span>
              <span className="mb-1 rounded-lg bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                You save {formatPrice(product.price - product.offerPrice)}
              </span>
            </>
          )}
        </div>
        <p className="mt-1 text-xs text-ink-400">Tax included. Shipping calculated at checkout.</p>

        <p className="mt-6 text-[15px] leading-7 text-ink-600">{product.description}</p>

        <div className="mt-8 border-t border-ink-100 pt-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-ink-900">Quantity</span>
            {lowStock && (
              <span className="text-xs font-medium text-amber-600">
                Only {product.quantity} left — order soon
              </span>
            )}
          </div>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <div className="inline-flex h-12 items-center rounded-xl border border-ink-200 bg-white">
              <button
                type="button"
                className="flex h-full w-12 items-center justify-center text-ink-500 transition hover:text-ink-900 disabled:opacity-30 cursor-pointer"
                onClick={() => setQuantity(clampQty(quantity - 1))}
                disabled={outOfStock || quantity <= 1}
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <input
                type="number"
                min={1}
                max={product.quantity}
                value={quantity}
                disabled={outOfStock}
                onChange={(e) => setQuantity(clampQty(Number(e.target.value) || 1))}
                className="h-full w-12 border-x border-ink-100 text-center text-sm font-semibold tabular-nums focus:outline-none"
                aria-label="Quantity"
              />
              <button
                type="button"
                className="flex h-full w-12 items-center justify-center text-ink-500 transition hover:text-ink-900 disabled:opacity-30 cursor-pointer"
                onClick={() => setQuantity(clampQty(quantity + 1))}
                disabled={outOfStock || quantity >= product.quantity}
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              disabled={outOfStock}
              onClick={() => requireLogin(handleAddToCart)}
              className="btn-ink h-12 flex-1"
            >
              <ShoppingCart className="h-4 w-4" /> Add to cart
            </button>
            <button
              disabled={outOfStock}
              onClick={() => requireLogin(handleBuyNow)}
              className="btn-brand h-12 flex-1"
            >
              <Zap className="h-4 w-4" /> Buy now
            </button>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => requireLogin(handleWishlist)}
              className={`btn-line flex-1 py-2 ${isWishlisted ? "border-brand-200 bg-brand-50 text-brand-700 hover:bg-brand-50" : ""}`}
              aria-pressed={isWishlisted}
            >
              <Heart className="h-4 w-4" fill={isWishlisted ? "currentColor" : "none"} />
              {isWishlisted ? "Saved" : "Save to wishlist"}
            </button>
            <button onClick={handleShare} className="btn-line py-2">
              <Share2 className="h-4 w-4" /> Share
            </button>
          </div>
        </div>

        <ul className="mt-8 grid gap-3 rounded-2xl bg-ink-50 p-5 text-sm sm:grid-cols-3">
          <li className="flex items-start gap-2.5">
            <Truck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
            <span><span className="block font-semibold text-ink-900">Fast delivery</span><span className="text-ink-500">2–4 business days</span></span>
          </li>
          <li className="flex items-start gap-2.5">
            <RotateCcw className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
            <span><span className="block font-semibold text-ink-900">Free returns</span><span className="text-ink-500">Within 30 days</span></span>
          </li>
          <li className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
            <span><span className="block font-semibold text-ink-900">1-year warranty</span><span className="text-ink-500">Official coverage</span></span>
          </li>
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="text-xs font-medium text-ink-400">Guaranteed safe checkout</span>
          <div className="flex items-center gap-2.5 text-2xl text-ink-300">
            <FaCcVisa /> <FaCcMastercard /> <FaCcPaypal /> <FaApplePay /> <FaGooglePay />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;
