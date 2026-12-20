import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, ShieldCheck, Star, Truck } from "lucide-react";
import logoImg from "../assets/logo1.png";
import headphonesImg from "../assets/headphones.webp";

export function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-ink-900 p-12 text-white lg:flex lg:flex-col">
        <div className="pointer-events-none absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.05)_1px,transparent_0)] [background-size:24px_24px]" />

        <Link to="/" className="relative flex items-center gap-2.5">
          <img src={logoImg} alt="" className="h-10 w-10" />
          <span className="text-xl font-bold tracking-tight">Electronica</span>
        </Link>

        <div className="relative my-auto">
          <img
            src={headphonesImg}
            alt=""
            className="mx-auto h-72 w-auto drop-shadow-[0_30px_50px_rgba(224,4,93,0.35)]"
          />
          <h2 className="mt-10 max-w-md text-3xl font-bold leading-tight tracking-tight">
            The best electronics, delivered to your door.
          </h2>
          <ul className="mt-6 space-y-3 text-sm text-ink-200">
            <li className="flex items-center gap-3"><Truck className="h-4 w-4 text-brand-400" /> Free shipping on orders over $1,000</li>
            <li className="flex items-center gap-3"><ShieldCheck className="h-4 w-4 text-brand-400" /> Official warranty on every product</li>
            <li className="flex items-center gap-3"><Star className="h-4 w-4 text-brand-400" /> Rated 4.8/5 by thousands of customers</li>
          </ul>
        </div>

        <p className="relative text-xs text-ink-400">© {new Date().getFullYear()} Electronica</p>
      </aside>

      {/* Form */}
      <main className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-sm">
          <Link to="/" className="mb-10 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-900">
              <img src={logoImg} alt="" className="h-7 w-7" />
            </span>
            <span className="text-xl font-bold tracking-tight text-ink-900">Electronica</span>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-ink-500">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-8 text-center text-sm text-ink-500">{footer}</div>}
        </div>
      </main>
    </div>
  );
}

export function AuthField({ id, label, icon: Icon, type = "text", hint, ...props }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      <div className="relative">
        {Icon && <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />}
        <input
          id={id}
          type={isPassword && show ? "text" : type}
          className={`field py-3 ${Icon ? "pl-10" : ""} ${isPassword ? "pr-11" : ""}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-300 hover:text-ink-600 cursor-pointer"
            aria-label={show ? "Hide password" : "Show password"}
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
      {hint && <p className="mt-1.5 text-xs text-ink-400">{hint}</p>}
    </div>
  );
}
