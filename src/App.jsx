import Home from "./Pages/Home";
import Shop from "./Pages/Shop";
import CartPage from "./Pages/CartPage";
import ProductDetails from "./Pages/ProductDetails";
import productsList from "../product";
import Checkout from "./Pages/CheckoutPage";
import CheckoutSuccess from "./Pages/CheckoutSuccessPage";
import { Route, Routes } from "react-router-dom";
import { lazy, Suspense, useState } from "react";

// Charts are heavy and admin-only, so load the dashboard on demand.
const Dashboard = lazy(() => import("./Pages/Dashboard"));
import Offers from "./Pages/Offers";
import SignUp from "./Pages/SignUp";
import Login from "./Pages/Login";
import LandingPage from "./Pages/LandingPage";
import NotFound from "./Pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  const [cart, setCart] = useState([]);
  const [allProducts, setAllProducts] = useState(productsList);
  const [products, setProducts] = useState(productsList);
  const [wishlist, setWishlist] = useState([]);

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <LandingPage
              cart={cart}
              setCart={setCart}
              wishlist={wishlist}
              setWishlist={setWishlist}
            />
          }
        />

        <Route
          path="/home"
          element={
            <Home
              products={products}
              setProducts={setProducts}
              allProducts={allProducts}
              setAllProducts={setAllProducts}
              cart={cart}
              setCart={setCart}
              wishlist={wishlist}
              setWishlist={setWishlist}
            />
          }
        />
        <Route
          path="/offers"
          element={
            <Offers
              products={products}
              setProducts={setProducts}
              allProducts={allProducts}
              setAllProducts={setAllProducts}
              cart={cart}
              setCart={setCart}
              wishlist={wishlist}
              setWishlist={setWishlist}
            />
          }
        />
        <Route
          path="/product/:id"
          element={
            <ProductDetails
              products={products}
              cart={cart}
              setCart={setCart}
              wishlist={wishlist}
              setWishlist={setWishlist}
            />
          }
        />
        <Route
          path="/shop"
          element={
            <Shop
              products={products}
              setProducts={setProducts}
              allProducts={allProducts}
              setAllProducts={setAllProducts}
              cart={cart}
              setCart={setCart}
              wishlist={wishlist}
              setWishlist={setWishlist}
            />
          }
        />
        <Route
          path="/dashboard"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-screen items-center justify-center">
                  <span className="h-8 w-8 animate-spin rounded-full border-2 border-ink-200 border-t-brand-600" />
                </div>
              }
            >
              <Dashboard
                cart={cart}
                setCart={setCart}
                wishlist={wishlist}
                setWishlist={setWishlist}
              />
            </Suspense>
          }
        />
        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              setCart={setCart}
              wishlist={wishlist}
              setWishlist={setWishlist}
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <Checkout
              cart={cart}
              setCart={setCart}
              wishlist={wishlist}
              setWishlist={setWishlist}
            />
          }
        />
        <Route
          path="/checkout/success"
          element={
            <CheckoutSuccess
              cart={cart}
              setCart={setCart}
              wishlist={wishlist}
              setWishlist={setWishlist}
            />
          }
        />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="*"
          element={
            <NotFound
              cart={cart}
              setCart={setCart}
              wishlist={wishlist}
              setWishlist={setWishlist}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;
