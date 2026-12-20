import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, X } from "lucide-react";

function LoginModal({ onClose, setIsOpen }) {
  const close = () => {
    onClose?.();
    setIsOpen?.(false);
  };

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-950/60 p-4 backdrop-blur-sm"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-[var(--shadow-pop)]"
      >
        <button
          onClick={close}
          className="icon-btn absolute right-4 top-4 text-ink-400 hover:bg-ink-50 hover:text-ink-700"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
          <Lock className="h-6 w-6" />
        </div>
        <h3 id="login-modal-title" className="text-center text-xl font-bold text-ink-900">
          Sign in to continue
        </h3>
        <p className="mt-2 text-center text-sm leading-6 text-ink-500">
          Create a free account or sign in to save items to your cart and
          wishlist and check out faster.
        </p>

        <div className="mt-7 flex flex-col gap-3">
          <Link to="/login" onClick={close} className="btn-brand w-full py-3">
            Sign in
          </Link>
          <Link to="/signup" onClick={close} className="btn-line w-full py-3">
            Create an account
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default LoginModal;
