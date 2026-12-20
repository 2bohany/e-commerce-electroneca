import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { FaCcVisa, FaCcMastercard, FaCcPaypal, FaApplePay, FaGooglePay } from "react-icons/fa";
import logoImg from "../assets/logo1.png";
import { useToast } from "./Toast";

const shopLinks = [
  { to: "/shop", label: "All products" },
  { to: "/offers", label: "Today’s deals" },
  { to: "/shop", label: "Laptops & Computers" },
  { to: "/shop", label: "Smartphones" },
  { to: "/shop", label: "Headphones" },
];

const accountLinks = [
  { to: "/login", label: "Sign in" },
  { to: "/signup", label: "Create account" },
  { to: "/cart", label: "Shopping cart" },
  { to: "/checkout", label: "Checkout" },
];

function Footer() {
  const [email, setEmail] = useState("");
  const { notify } = useToast();

  const subscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    notify("Thanks for subscribing! Check your inbox for 10% off.");
    setEmail("");
  };

  return (
    <footer className="mt-auto bg-ink-900 text-ink-300">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link to="/home" className="flex items-center gap-2.5">
            <img src={logoImg} alt="" className="h-10 w-10" />
            <span className="text-xl font-bold tracking-tight text-white">Electronica</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6">
            Your trusted destination for the latest electronics — genuine
            products, fair prices and support that actually helps.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm">
            <li className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-brand-400" /> Cairo, Egypt
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-brand-400" /> +20 100 000 0000
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-brand-400" /> support@electronica.shop
            </li>
          </ul>
        </div>

        <nav className="lg:col-span-2" aria-label="Shop">
          <h4 className="text-sm font-semibold text-white">Shop</h4>
          <ul className="mt-4 space-y-3 text-sm">
            {shopLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="transition hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="lg:col-span-2" aria-label="Account">
          <h4 className="text-sm font-semibold text-white">Account</h4>
          <ul className="mt-4 space-y-3 text-sm">
            {accountLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="transition hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h4 className="text-sm font-semibold text-white">Stay in the loop</h4>
          <p className="mt-4 text-sm leading-6">
            Get early access to deals and new arrivals. No spam, unsubscribe anytime.
          </p>
          <form onSubmit={subscribe} className="mt-4 flex gap-2">
            <label htmlFor="newsletter" className="sr-only">Email address</label>
            <input
              id="newsletter"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-11 min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white placeholder:text-ink-400 focus:border-brand-500 focus:outline-none"
            />
            <button type="submit" className="btn-brand h-11 shrink-0" aria-label="Subscribe">
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Subscribe</span>
            </button>
          </form>
          <div className="mt-6 flex gap-2">
            {[FaFacebookF, FaInstagram, FaXTwitter, FaYoutube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-ink-300 transition hover:bg-brand-600 hover:text-white"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} Electronica. All rights reserved.</p>
          <div className="flex items-center gap-3 text-2xl text-ink-400">
            <FaCcVisa /> <FaCcMastercard /> <FaCcPaypal /> <FaApplePay /> <FaGooglePay />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
