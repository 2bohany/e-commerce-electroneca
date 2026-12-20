import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, PackageX } from "lucide-react";
import ProductInfo from "../components/ProductInfo";
import Reviews from "../components/Reviews";
import RelatedProducts from "../components/RelatedProducts";
import useProduct from "../hooks/useProduct";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { categoryLabel } from "../lib/cart";

const ProductDetails = ({ cart, setCart, wishlist, setWishlist }) => {
  const { id } = useParams();
  const {
    product,
    relatedProducts,
    quantity,
    activeTab,
    loading,
    error,
    rating,
    comment,
    ratingSubmitted,
    commentSubmitted,
    setQuantity,
    setActiveTab,
    setRating,
    setComment,
    handleReviewSubmit,
  } = useProduct(id);

  let content;
  if (loading) {
    content = (
      <div className="grid animate-pulse gap-10 lg:grid-cols-2">
        <div className="aspect-square rounded-3xl bg-ink-100" />
        <div className="space-y-4">
          <div className="h-4 w-24 rounded bg-ink-100" />
          <div className="h-8 w-3/4 rounded bg-ink-100" />
          <div className="h-10 w-40 rounded bg-ink-100" />
          <div className="h-24 rounded bg-ink-100" />
        </div>
      </div>
    );
  } else if (error || !product) {
    content = (
      <div className="flex flex-col items-center py-24 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-50 text-ink-400">
          <PackageX className="h-7 w-7" />
        </div>
        <h1 className="text-xl font-semibold text-ink-900">Product not found</h1>
        <p className="mt-1 text-sm text-ink-500">It may have been removed or the link is incorrect.</p>
        <Link to="/shop" className="btn-brand mt-6">Back to shop</Link>
      </div>
    );
  } else {
    content = (
      <>
        <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-ink-400" aria-label="Breadcrumb">
          <Link to="/home" className="hover:text-ink-700">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-ink-700">
            {categoryLabel(product.category)}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="max-w-[16rem] truncate text-ink-700">{product.title}</span>
        </nav>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <ProductInfo
            product={product}
            quantity={quantity}
            setQuantity={setQuantity}
            setCart={setCart}
            wishlist={wishlist}
            setWishlist={setWishlist}
          />
        </motion.div>

        <div className="mt-16">
          <Reviews
            product={product}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            rating={rating}
            setRating={setRating}
            comment={comment}
            setComment={setComment}
            handleReviewSubmit={handleReviewSubmit}
            ratingSubmitted={ratingSubmitted}
            commentSubmitted={commentSubmitted}
          />
        </div>

        <div className="mt-16">
          <RelatedProducts
            relatedProducts={relatedProducts}
            setCart={setCart}
            wishlist={wishlist}
            setWishlist={setWishlist}
          />
        </div>
      </>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar cart={cart} setCart={setCart} wishlist={wishlist} setWishlist={setWishlist} />
      <main className="container-page flex-1 py-8 pb-20">{content}</main>
      <Footer />
    </div>
  );
};

export default ProductDetails;
