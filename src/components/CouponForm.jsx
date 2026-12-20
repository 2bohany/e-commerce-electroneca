import { useState } from "react";
import PropTypes from "prop-types";
import { Tag, X } from "lucide-react";

const CouponForm = ({ onApplyCoupon, onRemoveCoupon, currentCode, error }) => {
  const [couponCode, setCouponCode] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code && onApplyCoupon(code)) setCouponCode("");
  };

  if (currentCode) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5">
        <span className="inline-flex items-center gap-2 text-sm text-emerald-700">
          <Tag className="h-4 w-4" />
          <strong className="font-semibold">{currentCode}</strong> applied
        </span>
        <button
          type="button"
          onClick={onRemoveCoupon}
          className="text-emerald-700/70 hover:text-emerald-900 cursor-pointer"
          aria-label="Remove coupon"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="coupon" className="field-label">Promo code</label>
      <div className="flex gap-2">
        <input
          id="coupon"
          type="text"
          className={`field uppercase placeholder:normal-case ${error ? "border-red-300 focus:border-red-400 focus:ring-red-100" : ""}`}
          placeholder="Enter code"
          value={couponCode}
          onChange={(e) => setCouponCode(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "coupon-error" : undefined}
        />
        <button type="submit" className="btn-ink shrink-0" disabled={!couponCode.trim()}>
          Apply
        </button>
      </div>
      {error && (
        <p id="coupon-error" className="mt-1.5 text-xs text-red-600">{error}</p>
      )}
    </form>
  );
};

CouponForm.propTypes = {
  onApplyCoupon: PropTypes.func.isRequired,
  onRemoveCoupon: PropTypes.func.isRequired,
  currentCode: PropTypes.string,
  error: PropTypes.string,
};

export default CouponForm;
