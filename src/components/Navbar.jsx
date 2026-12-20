import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCallback, useContext, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  User,
  UserPlus,
  X,
} from "lucide-react";
import Search from "./Search";
import { UserContext } from "../Pages/User";
import logoImg from "../assets/logo1.png";
import useClickOutside from "../hooks/useClickOutside";
import { useToast } from "./Toast";
import {
  addItem,
  cartTotals,
  formatPrice,
  itemCount,
  lineTotal,
  removeItem,
  setItemQty,
  unitPrice,
} from "../lib/cart";

const popover = {
  initial: { opacity: 0, y: 8, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 8, scale: 0.98 },
  transition: { duration: 0.16 },
};

function Badge({ count }) {
  if (!count) return null;
  return (
    <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white ring-2 ring-ink-900">
      {count > 99 ? "99+" : count}
    </span>
  );
}

function Navbar({ cart = [], setCart = () => {}, wishlist = [], setWishlist = () => {} }) {
  const navigate = useNavigate();
  const { isLoggedIn, currentUser, logout } = useContext(UserContext);
  const { notify } = useToast();
  const [openMenu, setOpenMenu] = useState(null); // "cart" | "wishlist" | "user" | null
  const [mobileOpen, setMobileOpen] = useState(false);
  const actionsRef = useRef(null);

  const closeMenus = useCallback(() => setOpenMenu(null), []);
  useClickOutside(actionsRef, closeMenus, openMenu !== null);
  const toggle = (name) => setOpenMenu((m) => (m === name ? null : name));

  const handleLogout = () => {
    logout();
    setCart([]);
    setWishlist([]);
    setOpenMenu(null);
    navigate("/login");
  };

  const handleAddToCartFromWishlist = (product) => {
    if (!isLoggedIn) {
      notify("Please sign in to add items to your cart.", { type: "error" });
      return;
    }
    setCart((prev) => addItem(prev, product, 1));
    notify("Added to cart", { action: { to: "/cart", label: "View cart" } });
  };

  const count = itemCount(cart);
  const { subtotal } = cartTotals(cart);

  const navLinks = [
    { to: "/home", label: "Home" },
    { to: "/shop", label: "Shop" },
    { to: "/offers", label: "Deals" },
    ...(currentUser?.role === "admin" ? [{ to: "/dashboard", label: "Dashboard" }] : []),
  ];

  const linkClass = ({ isActive }) =>
    `relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive ? "text-white" : "text-ink-300 hover:text-white"
    }`;

  const initials = (currentUser?.username || "?").slice(0, 2).toUpperCase();

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="hidden bg-ink-950 text-ink-300 sm:block">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <p className="flex items-center gap-2">
            <Truck className="h-3.5 w-3.5 text-brand-400" />
            Free shipping on orders over $1,000 · 30-day hassle-free returns
          </p>
          <p className="hidden md:block">Support: support@electronica.shop</p>
        </div>
      </div>

      <div className="border-b border-white/5 bg-ink-900/95 backdrop-blur supports-[backdrop-filter]:bg-ink-900/85">
        <div className="container-page flex h-16 items-center gap-4 lg:gap-8">
          {/* Mobile menu toggle */}
          <button
            className="icon-btn -ml-2 text-white hover:bg-white/10 lg:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Brand */}
          <Link to="/home" className="flex shrink-0 items-center gap-2.5">
            <img src={logoImg} alt="" className="h-9 w-9" />
            <span className="text-lg font-bold tracking-tight text-white">
              Electronica
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {navLinks.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass}>
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive && (
                      <span className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-brand-500" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <Search className="mx-auto hidden w-full max-w-md md:block" />

          {/* Actions */}
          <div ref={actionsRef} className="ml-auto flex items-center gap-1 md:ml-0">
            {/* Wishlist */}
            <div className="relative">
              <button
                className={`icon-btn text-white hover:bg-white/10 ${openMenu === "wishlist" ? "bg-white/10" : ""}`}
                onClick={() => toggle("wishlist")}
                aria-label={`Wishlist, ${wishlist.length} items`}
                aria-expanded={openMenu === "wishlist"}
              >
                <Heart className="h-5 w-5" fill={wishlist.length ? "currentColor" : "none"} />
                <Badge count={wishlist.length} />
              </button>
              <AnimatePresence>
                {openMenu === "wishlist" && (
                  <motion.div
                    {...popover}
                    className="fixed inset-x-3 top-[4.5rem] origin-top-right rounded-2xl border border-ink-100 bg-white shadow-[var(--shadow-pop)] sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-96"
                  >
                    <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
                      <h3 className="font-semibold text-ink-900">Wishlist</h3>
                      <span className="text-xs text-ink-400">
                        {wishlist.length} {wishlist.length === 1 ? "item" : "items"}
                      </span>
                    </div>
                    {wishlist.length === 0 ? (
                      <div className="flex flex-col items-center px-6 py-10 text-center">
                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500">
                          <Heart className="h-6 w-6" />
                        </div>
                        <p className="font-medium text-ink-900">Your wishlist is empty</p>
                        <p className="mt-1 text-sm text-ink-400">
                          Tap the heart on any product to save it here.
                        </p>
                        <Link to="/shop" onClick={closeMenus} className="btn-ink mt-5">
                          Browse products
                        </Link>
                      </div>
                    ) : (
                      <ul className="scrollbar-thin max-h-96 divide-y divide-ink-100 overflow-y-auto">
                        {wishlist.map((product) => (
                          <li key={product.id} className="flex gap-3 px-5 py-4">
                            <Link to={`/product/${product.id}`} onClick={closeMenus} className="shrink-0">
                              <img
                                src={product.image}
                                alt={product.title}
                                className="h-16 w-16 rounded-xl bg-ink-50 object-contain p-1.5 mix-blend-multiply"
                              />
                            </Link>
                            <div className="flex min-w-0 flex-1 flex-col">
                              <Link
                                to={`/product/${product.id}`}
                                onClick={closeMenus}
                                className="line-clamp-2 text-sm font-medium text-ink-900 hover:text-brand-600"
                              >
                                {product.title}
                              </Link>
                              <span className="mt-0.5 text-sm font-semibold text-ink-900">
                                {formatPrice(unitPrice(product))}
                              </span>
                              <div className="mt-2 flex gap-2">
                                <button
                                  className="rounded-lg bg-ink-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-ink-800 cursor-pointer"
                                  onClick={() => handleAddToCartFromWishlist(product)}
                                >
                                  Add to cart
                                </button>
                                <button
                                  className="rounded-lg px-3 py-1.5 text-xs font-medium text-ink-500 transition hover:bg-ink-50 hover:text-red-600 cursor-pointer"
                                  onClick={() =>
                                    setWishlist((w) => w.filter((p) => p.id !== product.id))
                                  }
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Cart */}
            <div className="relative">
              <button
                className={`icon-btn text-white hover:bg-white/10 ${openMenu === "cart" ? "bg-white/10" : ""}`}
                onClick={() => toggle("cart")}
                aria-label={`Cart, ${count} items`}
                aria-expanded={openMenu === "cart"}
              >
                <ShoppingBag className="h-5 w-5" />
                <Badge count={count} />
              </button>
              <AnimatePresence>
                {openMenu === "cart" && (
                  <motion.div
                    {...popover}
                    className="fixed inset-x-3 top-[4.5rem] origin-top-right rounded-2xl border border-ink-100 bg-white shadow-[var(--shadow-pop)] sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-[26rem]"
                  >
                    <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
                      <h3 className="font-semibold text-ink-900">Your cart</h3>
                      <span className="text-xs text-ink-400">
                        {count} {count === 1 ? "item" : "items"}
                      </span>
                    </div>

                    {cart.length === 0 ? (
                      <div className="flex flex-col items-center px-6 py-10 text-center">
                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-50 text-ink-400">
                          <ShoppingBag className="h-6 w-6" />
                        </div>
                        <p className="font-medium text-ink-900">Your cart is empty</p>
                        <p className="mt-1 text-sm text-ink-400">
                          Looks like you haven’t added anything yet.
                        </p>
                        <Link to="/shop" onClick={closeMenus} className="btn-brand mt-5">
                          Start shopping
                        </Link>
                      </div>
                    ) : (
                      <>
                        <ul className="scrollbar-thin max-h-80 divide-y divide-ink-100 overflow-y-auto">
                          {cart.map((product) => (
                            <li key={product.id} className="flex gap-3 px-5 py-4">
                              <img
                                src={product.image}
                                alt={product.title}
                                className="h-16 w-16 shrink-0 rounded-xl bg-ink-50 object-contain p-1.5 mix-blend-multiply"
                              />
                              <div className="flex min-w-0 flex-1 flex-col">
                                <div className="flex items-start justify-between gap-2">
                                  <p className="line-clamp-2 text-sm font-medium text-ink-900">
                                    {product.title}
                                  </p>
                                  <button
                                    onClick={() => setCart((c) => removeItem(c, product.id))}
                                    className="shrink-0 text-ink-300 transition hover:text-red-600 cursor-pointer"
                                    aria-label={`Remove ${product.title}`}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                                <div className="mt-2 flex items-center justify-between">
                                  <div className="inline-flex items-center rounded-lg border border-ink-200">
                                    <button
                                      className="flex h-7 w-7 items-center justify-center text-ink-500 hover:text-ink-900 disabled:opacity-30 cursor-pointer"
                                      disabled={product.counter <= 1}
                                      onClick={() =>
                                        setCart((c) => setItemQty(c, product.id, product.counter - 1))
                                      }
                                      aria-label="Decrease quantity"
                                    >
                                      <Minus className="h-3.5 w-3.5" />
                                    </button>
                                    <span className="w-7 text-center text-sm font-medium tabular-nums">
                                      {product.counter}
                                    </span>
                                    <button
                                      className="flex h-7 w-7 items-center justify-center text-ink-500 hover:text-ink-900 disabled:opacity-30 cursor-pointer"
                                      disabled={product.counter >= product.quantity}
                                      onClick={() =>
                                        setCart((c) => setItemQty(c, product.id, product.counter + 1))
                                      }
                                      aria-label="Increase quantity"
                                    >
                                      <Plus className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                  <span className="text-sm font-semibold text-ink-900">
                                    {formatPrice(lineTotal(product))}
                                  </span>
                                </div>
                                {product.counter >= product.quantity && (
                                  <p className="mt-1 text-xs text-amber-600">
                                    Max available quantity reached
                                  </p>
                                )}
                              </div>
                            </li>
                          ))}
                        </ul>
                        <div className="space-y-3 border-t border-ink-100 px-5 py-4">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-ink-500">Subtotal</span>
                            <span className="text-base font-bold text-ink-900">
                              {formatPrice(subtotal)}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <Link to="/cart" onClick={closeMenus} className="btn-line">
                              View cart
                            </Link>
                            <Link to="/checkout" onClick={closeMenus} className="btn-brand">
                              Checkout
                            </Link>
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* User */}
            <div className="relative ml-1">
              <button
                className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition cursor-pointer ${
                  isLoggedIn
                    ? "bg-brand-600 text-white ring-2 ring-white/10 hover:ring-white/30"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
                onClick={() => toggle("user")}
                aria-label="Account menu"
                aria-expanded={openMenu === "user"}
              >
                {isLoggedIn ? initials : <User className="h-[18px] w-[18px]" />}
              </button>
              <AnimatePresence>
                {openMenu === "user" && (
                  <motion.div
                    {...popover}
                    className="absolute right-0 top-12 w-60 origin-top-right overflow-hidden rounded-2xl border border-ink-100 bg-white p-1.5 shadow-[var(--shadow-pop)]"
                  >
                    {!isLoggedIn ? (
                      <>
                        <div className="px-3 py-2.5">
                          <p className="text-sm font-semibold text-ink-900">Welcome</p>
                          <p className="text-xs text-ink-400">Sign in for the best experience</p>
                        </div>
                        <Link to="/login" onClick={closeMenus} className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-ink-700 hover:bg-ink-50">
                          <LogIn className="h-4 w-4 text-ink-400" /> Sign in
                        </Link>
                        <Link to="/signup" onClick={closeMenus} className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-ink-700 hover:bg-ink-50">
                          <UserPlus className="h-4 w-4 text-ink-400" /> Create account
                        </Link>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center gap-3 border-b border-ink-100 px-3 pb-3 pt-2">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                            {initials}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-ink-900">
                              {currentUser?.username}
                            </p>
                            <p className="text-xs capitalize text-ink-400">{currentUser?.role || "customer"}</p>
                          </div>
                        </div>
                        <div className="py-1">
                          {currentUser?.role === "admin" && (
                            <Link to="/dashboard" onClick={closeMenus} className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-ink-700 hover:bg-ink-50">
                              <LayoutDashboard className="h-4 w-4 text-ink-400" /> Dashboard
                            </Link>
                          )}
                          <Link to="/cart" onClick={closeMenus} className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-ink-700 hover:bg-ink-50">
                            <ShoppingBag className="h-4 w-4 text-ink-400" /> My cart
                          </Link>
                          <button onClick={handleLogout} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer">
                            <LogOut className="h-4 w-4" /> Sign out
                          </button>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile panel */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-white/5 lg:hidden"
            >
              <div className="container-page space-y-3 py-4">
                <Search className="md:hidden" onNavigate={() => setMobileOpen(false)} />
                <nav className="flex flex-col" aria-label="Mobile">
                  {navLinks.map((l) => (
                    <NavLink
                      key={l.to}
                      to={l.to}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `rounded-xl px-3 py-2.5 text-sm font-medium ${
                          isActive ? "bg-white/10 text-white" : "text-ink-300 hover:bg-white/5 hover:text-white"
                        }`
                      }
                    >
                      {l.label}
                    </NavLink>
                  ))}
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

export default Navbar;
