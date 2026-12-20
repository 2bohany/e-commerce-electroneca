// Shared cart / pricing helpers so every screen computes totals the same way.

export const TAX_RATE = 0.1;
export const FREE_SHIPPING_THRESHOLD = 1000;
export const SHIPPING_FEE = 5.99;

export const COUPONS = {
  SAVE10: 10,
  FREESHIP: 5,
  WELCOME20: 20,
  DISCOUNT10: 10,
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatPrice(value) {
  return currency.format(Number(value) || 0);
}

export function unitPrice(product) {
  return product.offerPrice || product.price;
}

export function hasDiscount(product) {
  return Boolean(product.offerPrice) && product.offerPrice < product.price;
}

export function discountPercent(product) {
  if (!hasDiscount(product)) return 0;
  return Math.round((1 - product.offerPrice / product.price) * 100);
}

export function lineTotal(item) {
  return unitPrice(item) * (item.counter || 1);
}

function withCounter(item, counter) {
  return {
    ...item,
    counter,
    isMaxCount: counter >= item.quantity,
    finalPrice: unitPrice(item) * counter,
  };
}

/** Adds a product (or increases its quantity) without exceeding stock. */
export function addItem(cart, product, qty = 1) {
  if (!product || !product.quantity) return cart;
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    const next = Math.min(existing.counter + qty, product.quantity);
    return cart.map((item) =>
      item.id === product.id ? withCounter(item, next) : item
    );
  }
  return [...cart, withCounter(product, Math.min(qty, product.quantity))];
}

/** Sets an exact quantity (clamped to 1..stock). */
export function setItemQty(cart, id, qty) {
  return cart.map((item) => {
    if (item.id !== id) return item;
    const next = Math.max(1, Math.min(qty, item.quantity));
    return withCounter(item, next);
  });
}

export function removeItem(cart, id) {
  return cart.filter((item) => item.id !== id);
}

export function itemCount(cart) {
  return cart.reduce((sum, item) => sum + (item.counter || 1), 0);
}

export function cartTotals(cart, discountPct = 0) {
  const subtotal = cart.reduce((sum, item) => sum + lineTotal(item), 0);
  const discount = (subtotal * discountPct) / 100;
  const afterDiscount = subtotal - discount;
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const tax = afterDiscount * TAX_RATE;
  const total = afterDiscount + tax + shipping;
  return { subtotal, discount, shipping, tax, total };
}

export const CATEGORIES = [
  { value: "Laptops&Computers", label: "Laptops & Computers" },
  { value: "Smartphones", label: "Smartphones" },
  { value: "Headphones", label: "Headphones" },
  { value: "TV", label: "TV & Displays" },
  { value: "Gaming Accessories", label: "Gaming Accessories" },
  { value: "SSD Hards and Graphic Cards", label: "Storage & GPUs" },
  { value: "Power Banks", label: "Power Banks" },
  { value: "Cameras", label: "Cameras" },
];

export function categoryLabel(value) {
  return CATEGORIES.find((c) => c.value === value)?.label || value;
}
