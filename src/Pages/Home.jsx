import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Footer from "../components/Footer";
import GoShopping from "../components/GoShopping";
import Navbar from "../components/Navbar";
import OffersAndShop from "../components/OffersAndShop";
import Products from "../components/Products";
import Slider from "../components/Slider";
import TrustBar from "../components/TrustBar";
import CategoryStrip from "../components/CategoryStrip";

function Home({
  products,
  setProducts,
  allProducts,
  cart,
  setCart,
  wishlist,
  setWishlist,
}) {
  // Home always shows the full catalogue, regardless of filters set in Shop.
  useEffect(() => {
    setProducts(allProducts);
  }, [allProducts, setProducts]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar cart={cart} setCart={setCart} wishlist={wishlist} setWishlist={setWishlist} />

      <main className="flex-1 space-y-14 pb-20 sm:space-y-20">
        <Slider />
        <TrustBar />
        <CategoryStrip />

        <section className="container-page grid gap-5 md:grid-cols-2">
          <OffersAndShop />
          <GoShopping />
        </section>

        <section className="container-page">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Trending now</p>
              <h2 className="section-title mt-1">Featured products</h2>
            </div>
            <Link
              to="/shop"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink-700 hover:text-brand-600"
            >
              View all
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <Products
            setCart={setCart}
            products={products}
            displayedProductsCount={12}
            wishlist={wishlist}
            setWishlist={setWishlist}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;
