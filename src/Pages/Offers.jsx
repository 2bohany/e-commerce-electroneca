import { useMemo } from "react";
import { BadgePercent, Clock } from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Products from "../components/Products";
import { discountPercent, hasDiscount } from "../lib/cart";

function Offers({ allProducts, cart, setCart, wishlist, setWishlist }) {
  const deals = useMemo(
    () => allProducts.filter(hasDiscount).sort((a, b) => discountPercent(b) - discountPercent(a)),
    [allProducts]
  );
  const best = deals.length ? discountPercent(deals[0]) : 0;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar cart={cart} setCart={setCart} wishlist={wishlist} setWishlist={setWishlist} />

      <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-ink-900">
        <BadgePercent className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 text-white/10" />
        <div className="container-page relative py-14 text-white sm:py-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
            <Clock className="h-3.5 w-3.5" /> Limited-time offers
          </span>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Today’s deals — save up to {best}%
          </h1>
          <p className="mt-3 max-w-xl text-brand-100">
            {deals.length} discounted products across every category. Prices
            shown already include the discount.
          </p>
        </div>
      </section>

      <main className="container-page flex-1 py-10 sm:py-14">
        <Products
          setCart={setCart}
          products={deals}
          displayedProductsCount={deals.length}
          wishlist={wishlist}
          setWishlist={setWishlist}
        />
      </main>

      <Footer />
    </div>
  );
}

export default Offers;
