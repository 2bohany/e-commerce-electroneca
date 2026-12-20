import Products from "./Products";

const RelatedProducts = ({ relatedProducts, setCart, wishlist, setWishlist }) => {
  if (!relatedProducts?.length) return null;
  return (
    <section>
      <p className="eyebrow">You may also like</p>
      <h2 className="section-title mt-1 mb-6">Related products</h2>
      <Products
        products={relatedProducts}
        displayedProductsCount={relatedProducts.length}
        setCart={setCart}
        wishlist={wishlist}
        setWishlist={setWishlist}
      />
    </section>
  );
};

export default RelatedProducts;
