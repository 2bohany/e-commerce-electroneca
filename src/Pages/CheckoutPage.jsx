import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Banknote, CreditCard, Lock, ShoppingBag, Wallet } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CartTotals from "../components/CartTotal";
import { cartTotals, COUPONS, formatPrice, lineTotal } from "../lib/cart";

const PAYMENT_METHODS = [
  { id: "card", label: "Credit / debit card", hint: "Visa, Mastercard, Amex", icon: CreditCard },
  { id: "paypal", label: "PayPal", hint: "You’ll be redirected to PayPal", icon: Wallet },
  { id: "cash", label: "Cash on delivery", hint: "Pay when your order arrives", icon: Banknote },
];

function Field({ label, name, className = "", ...props }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="field-label">{label}</label>
      <input id={name} name={name} className="field" {...props} />
    </div>
  );
}

function Section({ step, title, children }) {
  return (
    <section className="panel p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink-900 text-xs font-bold text-white">
          {step}
        </span>
        <h2 className="text-lg font-semibold text-ink-900">{title}</h2>
      </div>
      {children}
    </section>
  );
}

const formatCard = (v) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
const formatExpiry = (v) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

const Checkout = ({ cart, setCart, wishlist, setWishlist }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const coupon = location.state?.coupon || "";
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", address: "", country: "", state: "", city: "",
    zipCode: "", email: "", phone: "", paymentMethod: "card",
    cardName: "", cardNumber: "", expiry: "", cvc: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === "cardNumber") value = formatCard(value);
    if (name === "expiry") value = formatExpiry(value);
    if (name === "cvc") value = value.replace(/\D/g, "").slice(0, 4);
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const { subtotal, discount, shipping, tax, total } = cartTotals(cart, COUPONS[coupon] || 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      const orderTotal = total;
      setCart([]);
      navigate("/checkout/success", {
        state: { email: formData.email, total: orderTotal, name: formData.firstName },
      });
    }, 900);
  };

  if (cart.length === 0) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar cart={cart} setCart={setCart} wishlist={wishlist} setWishlist={setWishlist} />
        <main className="container-page flex flex-1 flex-col items-center justify-center py-24 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-ink-50 text-ink-400">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h1 className="text-xl font-semibold text-ink-900">Nothing to check out yet</h1>
          <p className="mt-2 text-sm text-ink-500">Add a few products to your cart first.</p>
          <Link to="/shop" className="btn-brand mt-6">Browse products</Link>
        </main>
        <Footer />
      </div>
    );
  }

  const isCard = formData.paymentMethod === "card";

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar cart={cart} setCart={setCart} wishlist={wishlist} setWishlist={setWishlist} />

      <main className="container-page flex-1 py-10 pb-20">
        <Link to="/cart" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-brand-600">
          <ArrowLeft className="h-4 w-4" /> Back to cart
        </Link>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink-900">Checkout</h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_400px]">
          <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
            <Section step={1} title="Contact information">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Email address" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required />
                <Field label="Phone number" name="phone" type="tel" autoComplete="tel" value={formData.phone} onChange={handleChange} placeholder="+20 100 000 0000" required />
              </div>
            </Section>

            <Section step={2} title="Shipping address">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="First name" name="firstName" autoComplete="given-name" value={formData.firstName} onChange={handleChange} required />
                <Field label="Last name" name="lastName" autoComplete="family-name" value={formData.lastName} onChange={handleChange} required />
                <Field label="Street address" name="address" autoComplete="street-address" className="sm:col-span-2" value={formData.address} onChange={handleChange} placeholder="Street, building, apartment" required />
                <Field label="City" name="city" autoComplete="address-level2" value={formData.city} onChange={handleChange} required />
                <Field label="State / region" name="state" autoComplete="address-level1" value={formData.state} onChange={handleChange} required />
                <Field label="ZIP / postal code" name="zipCode" autoComplete="postal-code" value={formData.zipCode} onChange={handleChange} required />
                <div>
                  <label htmlFor="country" className="field-label">Country</label>
                  <select id="country" name="country" autoComplete="country" value={formData.country} onChange={handleChange} className="field cursor-pointer" required>
                    <option value="">Select country</option>
                    <option value="EG">Egypt</option>
                    <option value="SA">Saudi Arabia</option>
                    <option value="JO">Jordan</option>
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="UK">United Kingdom</option>
                  </select>
                </div>
              </div>
            </Section>

            <Section step={3} title="Payment">
              <div className="grid gap-3" role="radiogroup" aria-label="Payment method">
                {PAYMENT_METHODS.map(({ id, label, hint, icon: Icon }) => {
                  const selected = formData.paymentMethod === id;
                  return (
                    <label
                      key={id}
                      className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
                        selected ? "border-brand-500 bg-brand-50/50 ring-4 ring-brand-50" : "border-ink-200 hover:border-ink-300"
                      }`}
                    >
                      <input type="radio" name="paymentMethod" value={id} checked={selected} onChange={handleChange} className="h-4 w-4 accent-brand-600" />
                      <Icon className={`h-5 w-5 ${selected ? "text-brand-600" : "text-ink-400"}`} />
                      <span className="flex-1">
                        <span className="block text-sm font-semibold text-ink-900">{label}</span>
                        <span className="block text-xs text-ink-400">{hint}</span>
                      </span>
                    </label>
                  );
                })}
              </div>

              {isCard && (
                <div className="mt-6 grid gap-4 rounded-xl border border-ink-100 bg-ink-50/50 p-5 sm:grid-cols-2">
                  <Field label="Name on card" name="cardName" autoComplete="cc-name" className="sm:col-span-2" value={formData.cardName} onChange={handleChange} required />
                  <Field label="Card number" name="cardNumber" autoComplete="cc-number" inputMode="numeric" className="sm:col-span-2" value={formData.cardNumber} onChange={handleChange} placeholder="1234 5678 9012 3456" minLength={19} required />
                  <Field label="Expiry date" name="expiry" autoComplete="cc-exp" inputMode="numeric" value={formData.expiry} onChange={handleChange} placeholder="MM/YY" pattern="(0[1-9]|1[0-2])/\d{2}" title="Use MM/YY format" required />
                  <Field label="CVC" name="cvc" autoComplete="cc-csc" inputMode="numeric" value={formData.cvc} onChange={handleChange} placeholder="123" minLength={3} required />
                </div>
              )}
            </Section>
          </form>

          <aside>
            <div className="panel sticky top-32 p-6">
              <ul className="scrollbar-thin -mr-2 mb-5 max-h-72 space-y-4 overflow-y-auto pr-2">
                {cart.map((item) => (
                  <li key={item.id} className="flex items-center gap-3">
                    <div className="relative shrink-0">
                      <img src={item.image} alt="" className="h-14 w-14 rounded-xl bg-ink-50 object-contain p-1.5 mix-blend-multiply" />
                      <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink-700 px-1 text-[10px] font-bold text-white">
                        {item.counter}
                      </span>
                    </div>
                    <p className="line-clamp-2 flex-1 text-sm font-medium text-ink-800">{item.title}</p>
                    <p className="text-sm font-semibold text-ink-900">{formatPrice(lineTotal(item))}</p>
                  </li>
                ))}
              </ul>
              <div className="border-t border-ink-100 pt-5">
                <CartTotals
                  subTotal={subtotal}
                  shipping={shipping}
                  tax={tax}
                  discount={discount}
                  total={total}
                  discountCode={coupon}
                  action={
                    <button type="submit" form="checkout-form" disabled={submitting} className="btn-brand w-full py-3.5 text-base">
                      {submitting ? (
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      ) : (
                        <Lock className="h-4 w-4" />
                      )}
                      {submitting ? "Placing order…" : `Pay ${formatPrice(total)}`}
                    </button>
                  }
                />
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Checkout;
