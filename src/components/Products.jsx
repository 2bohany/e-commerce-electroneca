import { useContext, useState } from "react";
import { PackageSearch } from "lucide-react";
import { UserContext } from "../Pages/User";
import LoginModal from "./LoginModal";
import ProductCard from "./ProductCard";
import { useToast } from "./Toast";
import { addItem } from "../lib/cart";

function Products({
  setCart,
  products,
  displayedProductsCount,
  isOffer,
  wishlist = [],
  setWishlist,
  onResetFilters,
  className = "",
}) {
  const { isLoggedIn } = useContext(UserContext);
  const { notify } = useToast();
  const [showLoginModal, setShowLoginModal] = useState(false);

  const list = isOffer
    ? products.filter((p) => p.offerPrice && p.offerPrice < p.price)
    : products.slice(0, displayedProductsCount);

  const handleAddToCart = (product) => {
    if (!isLoggedIn) return setShowLoginModal(true);
    setCart((prev) => addItem(prev, product, 1));
    notify(`${product.title} added to cart`, {
      action: { to: "/cart", label: "View cart" },
    });
  };

  const handleToggleWishlist = setWishlist
    ? (product) => {
        if (!isLoggedIn) return setShowLoginModal(true);
        const exists = wishlist.some((p) => p.id === product.id);
        setWishlist((prev) =>
          exists ? prev.filter((p) => p.id !== product.id) : [...prev, product]
        );
        notify(exists ? "Removed from wishlist" : "Saved to wishlist", {
          type: exists ? "info" : "success",
        });
      }
    : undefined;

  return (
    <>
      {list.length === 0 ? (
        <div className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-200 bg-white px-6 py-20 text-center ${className}`}>
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-50 text-ink-400">
            <PackageSearch className="h-7 w-7" />
          </div>
          <p className="font-semibold text-ink-900">No products found</p>
          <p className="mt-1 max-w-xs text-sm text-ink-400">
            Try adjusting your filters or price range to see more results.
          </p>
          {onResetFilters && (
            <button onClick={onResetFilters} className="btn-line mt-5">
              Clear all filters
            </button>
          )}
        </div>
      ) : (
        <div className={`grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4 ${className}`}>
          {list.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
              isWishlisted={wishlist.some((p) => p.id === product.id)}
            />
          ))}
        </div>
      )}

      {showLoginModal && <LoginModal onClose={() => setShowLoginModal(false)} />}
    </>
  );
}

export default Products;
