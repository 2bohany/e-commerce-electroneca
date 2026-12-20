import { describe, expect, it } from "vitest";
import productsList from "../../product";
import { makeCart, makeProduct } from "../test/utils";
import {
  addItem,
  cartTotals,
  CATEGORIES,
  categoryLabel,
  discountPercent,
  formatPrice,
  FREE_SHIPPING_THRESHOLD,
  hasDiscount,
  itemCount,
  lineTotal,
  removeItem,
  setItemQty,
  SHIPPING_FEE,
  unitPrice,
} from "./cart";

describe("pricing", () => {
  it.each([
    [1234.5, "$1,234.50"],
    ["19.9", "$19.90"],
    [0, "$0.00"],
    [undefined, "$0.00"],
    ["abc", "$0.00"],
  ])("formats %s as %s", (value, expected) => {
    expect(formatPrice(value)).toBe(expected);
  });

  it("charges the offer price when there is one", () => {
    expect(unitPrice(makeProduct())).toBe(80);
    expect(unitPrice(makeProduct({ offerPrice: undefined }))).toBe(100);
  });

  it("only reports a discount when the offer is cheaper", () => {
    expect(hasDiscount(makeProduct())).toBe(true);
    expect(hasDiscount(makeProduct({ offerPrice: 100 }))).toBe(false);
    expect(hasDiscount(makeProduct({ offerPrice: undefined }))).toBe(false);
  });

  it("rounds the discount percentage and returns 0 without a discount", () => {
    expect(discountPercent(makeProduct({ price: 3, offerPrice: 2 }))).toBe(33);
    expect(discountPercent(makeProduct({ offerPrice: undefined }))).toBe(0);
  });

  it("multiplies the unit price by the quantity", () => {
    expect(lineTotal({ ...makeProduct(), counter: 3 })).toBe(240);
  });
});

describe("addItem", () => {
  it("adds a new product with its quantity and line price", () => {
    expect(addItem([], makeProduct(), 2)).toEqual([
      expect.objectContaining({ id: 1, counter: 2, finalPrice: 160, isMaxCount: false }),
    ]);
  });

  it("increases the quantity instead of adding a second line", () => {
    const cart = addItem(addItem([], makeProduct(), 2), makeProduct(), 1);
    expect(cart).toHaveLength(1);
    expect(cart[0].counter).toBe(3);
  });

  it("never exceeds stock", () => {
    expect(addItem([], makeProduct(), 99)[0]).toMatchObject({ counter: 5, isMaxCount: true });
    const cart = makeCart([makeProduct(), 4]);
    expect(addItem(cart, makeProduct(), 4)[0]).toMatchObject({ counter: 5, isMaxCount: true });
  });

  it("ignores sold-out and missing products", () => {
    const cart = makeCart([makeProduct(), 1]);
    expect(addItem(cart, makeProduct({ id: 2, quantity: 0 }))).toBe(cart);
    expect(addItem(cart, undefined)).toBe(cart);
  });

  it("does not mutate the previous cart", () => {
    const cart = makeCart([makeProduct(), 1]);
    addItem(cart, makeProduct(), 1);
    expect(cart[0].counter).toBe(1);
  });
});

describe("setItemQty, removeItem and itemCount", () => {
  const cart = makeCart([makeProduct(), 2], [makeProduct({ id: 2 }), 3]);

  it.each([
    [0, 1],
    [-5, 1],
    [4, 4],
    [50, 5],
  ])("sets %i as %i, within 1 and stock", (qty, expected) => {
    const next = setItemQty(cart, 1, qty);
    expect(next[0]).toMatchObject({ counter: expected, finalPrice: expected * 80 });
    expect(next[1]).toBe(cart[1]);
  });

  it("removes only the matching item", () => {
    expect(removeItem(cart, 1).map((i) => i.id)).toEqual([2]);
    expect(removeItem(cart, 99)).toHaveLength(2);
  });

  it("counts units rather than lines", () => {
    expect(itemCount(cart)).toBe(5);
    expect(itemCount([])).toBe(0);
  });
});

describe("cartTotals", () => {
  const cartWorth = (price) => [
    { ...makeProduct({ price, offerPrice: undefined }), counter: 1 },
  ];

  it("is all zeros for an empty cart", () => {
    expect(cartTotals([])).toEqual({ subtotal: 0, discount: 0, shipping: 0, tax: 0, total: 0 });
  });

  it("adds 10% tax and the shipping fee", () => {
    const totals = cartTotals(cartWorth(200));
    expect(totals).toMatchObject({ subtotal: 200, discount: 0, shipping: SHIPPING_FEE });
    expect(totals.tax).toBeCloseTo(20);
    expect(totals.total).toBeCloseTo(225.99);
  });

  it("taxes the discounted amount", () => {
    const totals = cartTotals(cartWorth(200), 20);
    expect(totals.discount).toBeCloseTo(40);
    expect(totals.tax).toBeCloseTo(16);
    expect(totals.total).toBeCloseTo(181.99);
  });

  it("ships free from exactly the threshold", () => {
    expect(cartTotals(cartWorth(FREE_SHIPPING_THRESHOLD - 0.01)).shipping).toBe(SHIPPING_FEE);
    expect(cartTotals(cartWorth(FREE_SHIPPING_THRESHOLD)).shipping).toBe(0);
  });
});

describe("catalogue data", () => {
  it("has a unique id for every product", () => {
    expect(new Set(productsList.map((p) => p.id)).size).toBe(productsList.length);
  });

  it("only uses categories the shop can filter by", () => {
    const known = CATEGORIES.map((c) => c.value);
    expect(productsList.filter((p) => !known.includes(p.category))).toEqual([]);
  });

  it("has a valid price, stock and rating on every product", () => {
    const invalid = productsList.filter(
      (p) =>
        !(p.price > 0) ||
        !(p.quantity >= 0) ||
        !(p.rating?.rate >= 0 && p.rating.rate <= 5) ||
        (p.offerPrice && p.offerPrice > p.price)
    );
    expect(invalid).toEqual([]);
  });

  it("maps category values to labels and falls back to the raw value", () => {
    expect(categoryLabel("TV")).toBe("TV & Displays");
    expect(categoryLabel("Unknown")).toBe("Unknown");
  });
});
