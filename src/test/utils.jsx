import { useState } from "react";
import { render } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { UserProvider } from "../Pages/User";
import { ToastProvider } from "../components/Toast";
import { addItem } from "../lib/cart";

export const makeProduct = (overrides = {}) => ({
  id: 1,
  title: "Test Laptop",
  price: 100,
  offerPrice: 80,
  description: "A laptop used in tests.",
  category: "Laptops&Computers",
  image: "/laptop.png",
  quantity: 5,
  rating: { rate: 4.5, count: 10 },
  ...overrides,
});

/** Builds a cart from [product, qty] pairs the same way the app does. */
export const makeCart = (...entries) =>
  entries.reduce((cart, [product, qty]) => addItem(cart, product, qty), []);

export const signInAs = (user) =>
  localStorage.setItem("currentUser", JSON.stringify(user));

export const customer = { username: "sara", password: "Pass1!", role: "user" };
export const admin = { username: "admin", password: "admin123", role: "admin" };

function LocationProbe() {
  const { pathname, search } = useLocation();
  return <output data-testid="location">{pathname + search}</output>;
}

/** Holds the cart and wishlist state that App normally owns. */
function Store({ children, cart: initialCart = [], wishlist: initialWishlist = [] }) {
  const [cart, setCart] = useState(initialCart);
  const [wishlist, setWishlist] = useState(initialWishlist);
  return (
    <>
      {children({ cart, setCart, wishlist, setWishlist })}
      <output data-testid="cart">
        {cart.map((i) => `${i.id}x${i.counter}`).join(",")}
      </output>
      <output data-testid="wishlist">{wishlist.map((i) => i.id).join(",")}</output>
    </>
  );
}

/** Renders `ui(store)` with the router, user and toast providers around it. */
export function renderWithProviders(ui, { route = "/", cart, wishlist } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <UserProvider>
        <ToastProvider>
          <Store cart={cart} wishlist={wishlist}>{ui}</Store>
          <LocationProbe />
        </ToastProvider>
      </UserProvider>
    </MemoryRouter>
  );
}
