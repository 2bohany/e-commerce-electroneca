import { useCallback, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search as SearchIcon, X } from "lucide-react";
import productsList from "../../product";
import useClickOutside from "../hooks/useClickOutside";
import { categoryLabel, formatPrice, unitPrice } from "../lib/cart";

function SearchDropdown({ className = "", onNavigate }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return productsList
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [query]);

  const close = useCallback(() => setOpen(false), []);
  useClickOutside(ref, close, open);

  const go = (id) => {
    setOpen(false);
    setQuery("");
    onNavigate?.();
    navigate(`/product/${id}`);
  };

  const onKeyDown = (e) => {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[active].id);
    }
  };

  return (
    <div ref={ref} className={`relative ${className}`}>
      <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />
      <input
        type="search"
        value={query}
        placeholder="Search laptops, phones, headphones…"
        aria-label="Search products"
        className="h-10 w-full rounded-full border border-white/10 bg-white/10 pl-10 pr-9 text-sm text-white placeholder:text-ink-300 transition focus:border-white/30 focus:bg-white/15 focus:outline-none"
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
      />
      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-300 hover:text-white cursor-pointer"
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      )}

      {open && query.trim() && (
        <div className="absolute left-0 right-0 top-12 z-50 overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-[var(--shadow-pop)]">
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-ink-400">
              No products match “{query}”
            </div>
          ) : (
            <ul className="scrollbar-thin max-h-96 overflow-y-auto py-2" role="listbox">
              {results.map((p, i) => (
                <li key={p.id} role="option" aria-selected={i === active}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(p.id)}
                    className={`flex w-full items-center gap-3 px-3 py-2 text-left transition cursor-pointer ${
                      i === active ? "bg-ink-50" : ""
                    }`}
                  >
                    <img
                      src={p.image}
                      alt=""
                      className="h-11 w-11 shrink-0 rounded-lg bg-ink-50 object-contain p-1 mix-blend-multiply"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-ink-900">
                        {p.title}
                      </span>
                      <span className="block text-xs text-ink-400">
                        {categoryLabel(p.category)}
                      </span>
                    </span>
                    <span className="text-sm font-semibold text-ink-900">
                      {formatPrice(unitPrice(p))}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchDropdown;
