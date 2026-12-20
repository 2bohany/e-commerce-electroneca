import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, ShoppingBag } from "lucide-react";
import CartItem from "../components/CartItem.jsx";
import CartTotals from "../components/CartTotal.jsx";
import CouponForm from "../components/CouponForm.jsx";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { cartTotals, COUPONS, itemCount, removeItem, setItemQty } from "../lib/cart";

function CartPage({ cart, setCart, wishlist, setWishlist }) {
  const navigate = useNavigate();
  const [discountCode, setDiscountCode] = useState("");
  const [couponError, setCouponError] = useState("");
  const discountPct = COUPONS[discountCode] || 0;

  const handleApplyCoupon = (code) => {
    if (COUPONS[code]) {
      setDiscountCode(code);
      setCouponError("");
      return true;
    }
    setCouponError("That code isn’t valid. Please check and try again.");
    return false;
  };

  const handleQuantityChange = (id, amount) => {
    setCart((prev) => {
      const item = prev.find((i) => i.id === id);
      return item ? setItemQty(prev, id, item.counter + amount) : prev;
    });
  };

  const { subtotal, discount, shipping, tax, total } = cartTotals(cart, discountPct);
  const count = itemCount(cart);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar cart={cart} setCart={setCart} wishlist={wishlist} setWishlist={setWishlist} />

      <main className="container-page flex-1 py-10 pb-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-ink-900">Shopping cart</h1>
            <p className="mt-1 text-sm text-ink-500">
              {count} {count === 1 ? "item" : "items"} in your cart
            </p>
          </div>
          <Link to="/shop" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-600 hover:text-brand-600">
            <ArrowLeft className="h-4 w-4" /> Continue shopping
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="panel flex flex-col items-center px-6 py-20 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-ink-50 text-ink-400">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <h2 className="text-xl font-semibold text-ink-900">Your cart is empty</h2>
            <p className="mt-2 max-w-sm text-sm text-ink-500">
              Browse our catalogue and add your favourite products — they’ll show up here.
            </p>
            <Link to="/shop" className="btn-brand mt-6 px-6 py-3">
              Start shopping <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
            <section className="panel p-5 sm:p-6" aria-label="Cart items">
              <ul className="divide-y divide-ink-100">
                {cart.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onQuantityChange={handleQuantityChange}
                    onRemove={(id) => setCart((prev) => removeItem(prev, id))}
                  />
                ))}
              </ul>
            </section>

            <aside>
              <div className="panel sticky top-32 p-6">
                <CartTotals
                  subTotal={subtotal}
                  shipping={shipping}
                  tax={tax}
                  discount={discount}
                  total={total}
                  discountCode={discountCode}
                  action={
                    <button
                      onClick={() => navigate("/checkout", { state: { coupon: discountCode } })}
                      className="btn-brand w-full py-3.5 text-base"
                    >
                      Proceed to checkout <ArrowRight className="h-4 w-4" />
                    </button>
                  }
                >
                  <CouponForm
                    onApplyCoupon={handleApplyCoupon}
                    onRemoveCoupon={() => setDiscountCode("")}
                    currentCode={discountCode}
                    error={couponError}
                  />
                </CartTotals>
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default CartPage;
