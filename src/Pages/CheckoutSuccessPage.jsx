import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Mail, Package, Truck } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { formatPrice } from "../lib/cart";

const CheckoutSuccess = ({ cart = [], setCart = () => {}, wishlist, setWishlist }) => {
  const { state } = useLocation();
  const orderNumber = useMemo(
    () => `EL-${Math.floor(100000 + Math.random() * 900000)}`,
    []
  );

  const steps = [
    { icon: Check, label: "Order confirmed", done: true },
    { icon: Package, label: "Preparing", done: false },
    { icon: Truck, label: "On the way", done: false },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar cart={cart} setCart={setCart} wishlist={wishlist} setWishlist={setWishlist} />

      <main className="container-page flex flex-1 items-center justify-center py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="panel w-full max-w-xl p-8 text-center sm:p-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.15 }}
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
          >
            <Check className="h-8 w-8" strokeWidth={3} />
          </motion.div>

          <h1 className="mt-6 text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
            Thank you{state?.name ? `, ${state.name}` : ""}!
          </h1>
          <p className="mt-2 text-ink-500">Your order has been placed successfully.</p>

          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-100 bg-ink-100 text-left">
            <div className="bg-white p-4">
              <p className="text-xs text-ink-400">Order number</p>
              <p className="mt-0.5 font-semibold text-ink-900">{orderNumber}</p>
            </div>
            <div className="bg-white p-4">
              <p className="text-xs text-ink-400">Total paid</p>
              <p className="mt-0.5 font-semibold text-ink-900">
                {state?.total != null ? formatPrice(state.total) : "—"}
              </p>
            </div>
          </div>

          <ol className="mt-8 flex items-center justify-between">
            {steps.map(({ icon: Icon, label, done }, i) => (
              <li key={label} className="flex flex-1 items-center">
                <div className="flex flex-col items-center gap-2">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-full ${done ? "bg-brand-600 text-white" : "bg-ink-50 text-ink-300"}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className={`text-xs font-medium ${done ? "text-ink-900" : "text-ink-400"}`}>{label}</span>
                </div>
                {i < steps.length - 1 && <span className="mx-2 mb-6 h-px flex-1 bg-ink-100" />}
              </li>
            ))}
          </ol>

          {state?.email && (
            <p className="mt-8 flex items-center justify-center gap-2 text-sm text-ink-500">
              <Mail className="h-4 w-4" /> A confirmation was sent to <strong className="text-ink-800">{state.email}</strong>
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link to="/shop" className="btn-brand px-6 py-3">Continue shopping</Link>
            <Link to="/home" className="btn-line px-6 py-3">Back to home</Link>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default CheckoutSuccess;
