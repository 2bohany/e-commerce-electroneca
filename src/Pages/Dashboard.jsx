import { useContext } from "react";
import { Link, Navigate } from "react-router-dom";
import { BadgePercent, Boxes, PackageCheck, Star } from "lucide-react";
import DoughnutOffersChart from "../components/DoughnutOffersChart";
import CategoryCountChart from "../components/CategoryCountChart.jsx";
import RatingDashboard from "../components/RatingDashboard";
import ProductQuantitiesChart from "../components/ProductQuantitiesChart.jsx";
import ChartsDashboard from "../components/ChartsDashboard.jsx";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { UserContext } from "./User";
import productsList from "../../product";
import { hasDiscount } from "../lib/cart";

const DashboardPage = ({ cart, setCart, wishlist, setWishlist }) => {
  const { currentUser } = useContext(UserContext);
  if (currentUser?.role !== "admin") return <Navigate to="/login" replace />;

  const totalStock = productsList.reduce((s, p) => s + (p.quantity || 0), 0);
  const avgRating =
    productsList.reduce((s, p) => s + (p.rating?.rate || 0), 0) / productsList.length;
  const onOffer = productsList.filter(hasDiscount).length;
  const outOfStock = productsList.filter((p) => !p.quantity).length;

  const kpis = [
    { label: "Total products", value: productsList.length, icon: Boxes, tone: "bg-ink-900 text-white" },
    { label: "Units in stock", value: totalStock.toLocaleString(), icon: PackageCheck, tone: "bg-emerald-50 text-emerald-600", sub: `${outOfStock} out of stock` },
    { label: "Products on offer", value: onOffer, icon: BadgePercent, tone: "bg-brand-50 text-brand-600", sub: `${Math.round((onOffer / productsList.length) * 100)}% of catalogue` },
    { label: "Average rating", value: avgRating.toFixed(2), icon: Star, tone: "bg-amber-50 text-amber-500", sub: "out of 5" },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar cart={cart} setCart={setCart} wishlist={wishlist} setWishlist={setWishlist} />

      <main className="container-page flex-1 py-10 pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Admin</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink-900">Store overview</h1>
            <p className="mt-1 text-sm text-ink-500">
              Welcome back, {currentUser?.username}. Here’s how the catalogue looks today.
            </p>
          </div>
          <Link to="/shop" className="btn-line">View storefront</Link>
        </div>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map(({ label, value, icon: Icon, tone, sub }) => (
            <div key={label} className="panel flex items-start justify-between p-5">
              <div>
                <p className="text-sm text-ink-500">{label}</p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-ink-900">{value}</p>
                {sub && <p className="mt-1 text-xs text-ink-400">{sub}</p>}
              </div>
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}>
                <Icon className="h-5 w-5" />
              </span>
            </div>
          ))}
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3"><CategoryCountChart products={productsList} /></div>
          <div className="lg:col-span-2"><DoughnutOffersChart products={productsList} /></div>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3"><ChartsDashboard products={productsList} /></div>
          <div className="lg:col-span-2"><RatingDashboard products={productsList} /></div>
        </section>

        <section className="mt-6">
          <ProductQuantitiesChart products={productsList} />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default DashboardPage;
