import { Range } from "react-range";
import { RotateCcw } from "lucide-react";
import { CATEGORIES } from "../lib/cart";

export const PRICE_MIN = 0;
export const PRICE_MAX = 4000;

function SideFilter({ filters, setFilters, counts = {}, onReset }) {
  const { category, min, max, inStock } = filters;
  const update = (patch) => setFilters((f) => ({ ...f, ...patch }));

  const clampNum = (v, fallback) => {
    const n = Number(String(v).replace(/[^\d.]/g, ""));
    return Number.isFinite(n) ? n : fallback;
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-ink-900">Filters</h2>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-400 transition hover:text-brand-600 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      <fieldset>
        <legend className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-400">
          Category
        </legend>
        <div className="space-y-1">
          {[{ value: "", label: "All categories" }, ...CATEGORIES].map((c) => {
            const active = category === c.value;
            return (
              <label
                key={c.value || "all"}
                className={`flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
                  active ? "bg-ink-900 font-medium text-white" : "text-ink-600 hover:bg-ink-50"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="category"
                    className="sr-only"
                    checked={active}
                    onChange={() => update({ category: c.value })}
                  />
                  {c.label}
                </span>
                <span className={`text-xs tabular-nums ${active ? "text-ink-300" : "text-ink-300"}`}>
                  {c.value ? counts[c.value] ?? 0 : counts.__all ?? 0}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-4 text-xs font-semibold uppercase tracking-wider text-ink-400">
          Price range
        </legend>
        <div className="px-2">
          <Range
            step={50}
            min={PRICE_MIN}
            max={PRICE_MAX}
            values={[min, max]}
            onChange={([newMin, newMax]) => update({ min: newMin, max: newMax })}
            renderTrack={({ props, children }) => (
              <div
                onMouseDown={props.onMouseDown}
                onTouchStart={props.onTouchStart}
                className="flex h-6 w-full items-center"
                style={props.style}
              >
                <div
                  ref={props.ref}
                  className="h-1.5 w-full rounded-full"
                  style={{
                    background: `linear-gradient(to right, var(--color-ink-100) ${
                      ((min - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100
                    }%, var(--color-brand-600) ${
                      ((min - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100
                    }%, var(--color-brand-600) ${
                      ((max - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100
                    }%, var(--color-ink-100) ${
                      ((max - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100
                    }%)`,
                  }}
                >
                  {children}
                </div>
              </div>
            )}
            renderThumb={({ props }) => {
              const { key, ...rest } = props;
              return (
                <div
                  key={key}
                  {...rest}
                  className="h-5 w-5 rounded-full border-2 border-brand-600 bg-white shadow-md focus:outline-none focus:ring-4 focus:ring-brand-100"
                />
              );
            }}
          />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <label className="block">
            <span className="mb-1 block text-xs text-ink-400">Min</span>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-ink-300">$</span>
              <input
                inputMode="numeric"
                value={min}
                onChange={(e) => update({ min: Math.min(clampNum(e.target.value, 0), max) })}
                className="field py-2 pl-7"
              />
            </div>
          </label>
          <label className="block">
            <span className="mb-1 block text-xs text-ink-400">Max</span>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-ink-300">$</span>
              <input
                inputMode="numeric"
                value={max}
                onChange={(e) =>
                  update({ max: Math.min(Math.max(clampNum(e.target.value, PRICE_MAX), 0), PRICE_MAX) })
                }
                className="field py-2 pl-7"
              />
            </div>
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-400">
          Availability
        </legend>
        <label className="flex cursor-pointer items-center gap-3 text-sm text-ink-700">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => update({ inStock: e.target.checked })}
            className="h-4 w-4 rounded border-ink-300 accent-brand-600"
          />
          In stock only
        </label>
      </fieldset>
    </div>
  );
}

export default SideFilter;
