import { useContext } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Cpu, Gem, MousePointerClick, Palette, Star } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TrustBar from "../components/TrustBar";
import CategoryStrip from "../components/CategoryStrip";
import { UserContext } from "./User";
import headphonesImg from "../assets/headphones.webp";
import smartwatchImg from "../assets/smart-watch.webp";

const features = [
  {
    icon: Palette,
    title: "Thoughtful design",
    description: "Sleek aesthetics meet functional elegance — products that look as good as they perform.",
  },
  {
    icon: Cpu,
    title: "Latest technology",
    description: "Cutting-edge devices that keep you ahead, from AI-powered laptops to next-gen audio.",
  },
  {
    icon: MousePointerClick,
    title: "Effortless to use",
    description: "Intuitive products and a store experience designed to be simple from browse to delivery.",
  },
  {
    icon: Gem,
    title: "Built to last",
    description: "Premium materials, official warranties and brands you can trust for years to come.",
  },
];

const stats = [
  { value: "100+", label: "Curated products" },
  { value: "8", label: "Categories" },
  { value: "4.8★", label: "Average rating" },
  { value: "24/7", label: "Customer support" },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5 },
};

const LandingPage = ({ cart, setCart, wishlist, setWishlist }) => {
  const { isLoggedIn } = useContext(UserContext);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar cart={cart} setCart={setCart} wishlist={wishlist} setWishlist={setWishlist} />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-ink-900 text-white">
          <div className="pointer-events-none absolute -right-40 top-0 h-[36rem] w-[36rem] rounded-full bg-brand-600/25 blur-3xl" />
          <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.05)_1px,transparent_0)] [background-size:28px_28px]" />

          <div className="container-page relative grid items-center gap-12 py-16 md:grid-cols-2 md:py-24 lg:py-28">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-ink-200 backdrop-blur">
                <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                New arrivals every week
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                Electronics that
                <br />
                <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">
                  fit your life.
                </span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-8 text-ink-200">
                Discover laptops, phones, audio and accessories from the brands
                you love — at prices that make sense, with delivery you can count on.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link to="/shop" className="btn-brand px-6 py-3.5 text-base">
                  Shop now <ArrowRight className="h-4 w-4" />
                </Link>
                {isLoggedIn ? (
                  <Link to="/offers" className="btn-ghost-light px-6 py-3.5 text-base">View deals</Link>
                ) : (
                  <Link to="/signup" className="btn-ghost-light px-6 py-3.5 text-base">Create free account</Link>
                )}
              </div>
              <div className="mt-10 flex items-center gap-4">
                <div className="flex -space-x-2">
                  {["AM", "SK", "YH", "NR"].map((n, i) => (
                    <span
                      key={n}
                      className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink-900 text-[10px] font-bold"
                      style={{ background: ["#e0045d", "#304463", "#ef1f73", "#445a79"][i] }}
                    >
                      {n}
                    </span>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />)}
                  </div>
                  <p className="text-ink-300">Loved by 10,000+ shoppers</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="relative flex justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <div className="absolute inset-10 rounded-full border border-white/10" />
              <div className="absolute inset-24 rounded-full border border-white/5" />
              <motion.img
                src={headphonesImg}
                alt="Wireless headphones"
                className="relative w-[300px] drop-shadow-[0_30px_50px_rgba(224,4,93,0.45)] sm:w-[420px]"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </div>

          <div className="relative border-t border-white/5">
            <dl className="container-page grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-xs text-ink-400">{s.label}</dt>
                  <dd className="mt-1 text-2xl font-bold tracking-tight">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="space-y-20 py-16 sm:space-y-24 sm:py-20">
          <TrustBar />
          <CategoryStrip />

          {/* Features */}
          <section className="container-page">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <motion.div {...fadeUp} className="relative order-2 flex justify-center lg:order-1">
                <div className="absolute inset-8 rounded-[3rem] bg-gradient-to-br from-ink-100 to-brand-50" />
                <img
                  src={smartwatchImg}
                  alt="Smartwatch"
                  className="relative w-[300px] drop-shadow-[0_25px_35px_rgba(0,25,55,0.25)] sm:w-[380px]"
                />
              </motion.div>

              <div className="order-1 lg:order-2">
                <motion.div {...fadeUp}>
                  <p className="eyebrow">Why Electronica</p>
                  <h2 className="section-title mt-2">Quality you can feel, service you can trust</h2>
                  <p className="mt-4 max-w-lg text-ink-500">
                    Every product in our catalogue is hand-picked and backed by an
                    official warranty — so you can buy with complete confidence.
                  </p>
                </motion.div>
                <div className="mt-10 grid gap-5 sm:grid-cols-2">
                  {features.map(({ icon: Icon, title, description }, idx) => (
                    <motion.div
                      key={title}
                      {...fadeUp}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                      className="panel p-5 transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 font-semibold text-ink-900">{title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-ink-500">{description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="container-page">
            <motion.div
              {...fadeUp}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 px-6 py-14 text-center text-white sm:px-12"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.08)_1px,transparent_0)] [background-size:22px_22px]" />
              <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">
                Ready to upgrade your setup?
              </h2>
              <p className="relative mx-auto mt-3 max-w-xl text-brand-100">
                Explore deals of up to 25% off across laptops, phones, audio and more.
              </p>
              <div className="relative mt-8 flex flex-wrap justify-center gap-3">
                <Link to="/shop" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-brand-700 shadow-sm transition hover:bg-brand-50">
                  Start shopping <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/offers" className="btn-ghost-light px-6 py-3.5 text-base">See today’s deals</Link>
              </div>
            </motion.div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;
