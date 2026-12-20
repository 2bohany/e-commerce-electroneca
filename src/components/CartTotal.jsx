import PropTypes from "prop-types";
import { Lock } from "lucide-react";
import { formatPrice, FREE_SHIPPING_THRESHOLD, TAX_RATE } from "../lib/cart";

const Row = ({ label, value, className = "" }) => (
  <div className={`flex items-center justify-between text-sm ${className}`}>
    <span className="text-ink-500">{label}</span>
    <span className="font-medium text-ink-900">{value}</span>
  </div>
);

const CartTotals = ({ subTotal, shipping, tax, discount, total, discountCode, children, action }) => {
  const remaining = FREE_SHIPPING_THRESHOLD - subTotal;
  const progress = Math.min(100, (subTotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div>
      <h2 className="text-lg font-semibold text-ink-900">Order summary</h2>

      {subTotal > 0 && (
        <div className="mt-4 rounded-xl bg-ink-50 p-3.5">
          <p className="text-xs text-ink-600">
            {remaining > 0 ? (
              <>Add <strong className="text-ink-900">{formatPrice(remaining)}</strong> more for free shipping</>
            ) : (
              <strong className="text-emerald-700">You’ve unlocked free shipping 🎉</strong>
            )}
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-200">
            <div
              className={`h-full rounded-full transition-all duration-500 ${remaining > 0 ? "bg-brand-600" : "bg-emerald-500"}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {children && <div className="mt-5">{children}</div>}

      <div className="mt-5 space-y-3 border-t border-ink-100 pt-5">
        <Row label="Subtotal" value={formatPrice(subTotal)} />
        {discount > 0 && (
          <Row
            label={`Discount${discountCode ? ` (${discountCode})` : ""}`}
            value={`−${formatPrice(discount)}`}
            className="[&>span:last-child]:text-emerald-600"
          />
        )}
        <Row label="Shipping" value={shipping === 0 ? "Free" : formatPrice(shipping)} />
        <Row label={`Estimated tax (${Math.round(TAX_RATE * 100)}%)`} value={formatPrice(tax)} />
      </div>

      <div className="mt-5 flex items-baseline justify-between border-t border-ink-100 pt-5">
        <span className="text-base font-semibold text-ink-900">Total</span>
        <span className="text-2xl font-extrabold tracking-tight text-ink-900">{formatPrice(total)}</span>
      </div>

      {action && <div className="mt-6">{action}</div>}

      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-ink-400">
        <Lock className="h-3.5 w-3.5" /> Secure, encrypted checkout
      </p>
    </div>
  );
};

CartTotals.propTypes = {
  subTotal: PropTypes.number.isRequired,
  shipping: PropTypes.number.isRequired,
  tax: PropTypes.number.isRequired,
  discount: PropTypes.number,
  total: PropTypes.number.isRequired,
  discountCode: PropTypes.string,
  children: PropTypes.node,
  action: PropTypes.node,
};

export default CartTotals;
