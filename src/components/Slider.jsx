import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import headphonesImg from "../assets/headphones.webp";
import smartwatchImg from "../assets/smart-watch.webp";
import productsList from "../../product";

const laptop = productsList.find((p) => p.id === 2);

const slides = [
  {
    eyebrow: "New season audio",
    title: "Sound that moves with you",
    text: "Wireless headphones with studio-grade clarity and all-day comfort.",
    cta: { to: "/shop", label: "Shop audio" },
    image: headphonesImg,
    bg: "from-ink-900 via-ink-800 to-[#3a0a2a]",
    glow: "bg-brand-600/40",
  },
  {
    eyebrow: "Up to 25% off",
    title: "Deals worth unboxing",
    text: "Limited-time savings across laptops, phones, gaming gear and more.",
    cta: { to: "/offers", label: "See today’s deals" },
    image: smartwatchImg,
    bg: "from-[#1a0b3a] via-ink-900 to-ink-950",
    glow: "bg-sky-500/30",
  },
  {
    eyebrow: "Work & create",
    title: laptop ? laptop.title : "Power for every workflow",
    text: "Ultra-thin, all-day battery and the performance to keep up with you.",
    cta: { to: laptop ? `/product/${laptop.id}` : "/shop", label: "Discover now" },
    image: laptop?.image,
    imageBg: true,
    bg: "from-ink-950 via-ink-900 to-ink-700",
    glow: "bg-violet-500/30",
  },
];

function Slider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (dir) => setIndex((i) => (i + dir + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [paused, index]);

  const s = slides[index];

  return (
    <section className="container-page pt-6">
      <div
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${s.bg} transition-colors duration-700`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-roledescription="carousel"
      >
        <div className={`pointer-events-none absolute -right-20 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full blur-3xl ${s.glow}`} />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)] [background-size:24px_24px]" />

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="relative grid min-h-[420px] items-center gap-6 px-6 py-12 sm:px-12 md:grid-cols-2 md:py-16 lg:px-16"
          >
            <div>
              <motion.p
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.05 }}
                className="inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-300"
              >
                {s.eyebrow}
              </motion.p>
              <motion.h2
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="mt-5 max-w-lg text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
              >
                {s.title}
              </motion.h2>
              <motion.p
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="mt-4 max-w-md text-base leading-7 text-ink-200"
              >
                {s.text}
              </motion.p>
              <motion.div initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
                <Link to={s.cta.to} className="btn-brand mt-8 px-6 py-3">
                  {s.cta.label} <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </div>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center"
            >
              {s.imageBg ? (
                <div className="rounded-3xl bg-white p-6 shadow-2xl">
                  <img src={s.image} alt="" className="h-56 w-auto object-contain sm:h-64" />
                </div>
              ) : (
                <img
                  src={s.image}
                  alt=""
                  className="h-64 w-auto object-contain drop-shadow-[0_25px_40px_rgba(224,4,93,0.35)] sm:h-80"
                />
              )}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-5 left-6 flex items-center gap-2 sm:left-12 lg:left-16">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === index ? "w-8 bg-white" : "w-3 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
        <div className="absolute bottom-4 right-6 flex gap-2 sm:right-12">
          <button onClick={() => go(-1)} className="icon-btn border border-white/15 bg-white/5 text-white hover:bg-white/15" aria-label="Previous slide">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button onClick={() => go(1)} className="icon-btn border border-white/15 bg-white/5 text-white hover:bg-white/15" aria-label="Next slide">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Slider;
