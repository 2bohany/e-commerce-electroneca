import { describe, expect, it } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Route, Routes } from "react-router-dom";
import CartPage from "./CartPage";
import Checkout from "./CheckoutPage";
import { makeCart, makeProduct, renderWithProviders } from "../test/utils";

const laptop = makeProduct({ price: 100, offerPrice: undefined, quantity: 3 });
const phone = makeProduct({ id: 2, title: "Test Phone", price: 50, offerPrice: undefined });

const setup = (cart) => {
  renderWithProviders(
    (store) => (
      <Routes>
        <Route path="/cart" element={<CartPage {...store} />} />
        <Route path="/checkout" element={<Checkout {...store} />} />
      </Routes>
    ),
    { route: "/cart", cart }
  );
  return userEvent.setup();
};

const row = (label) => screen.getByText(label).parentElement;
const line = (title) =>
  within(screen.getByRole("region", { name: "Cart items" })).getByText(title).closest("li");

describe("CartPage", () => {
  it("shows an empty state", () => {
    setup([]);
    expect(screen.getByText("Your cart is empty")).toBeInTheDocument();
    expect(screen.queryByText("Order summary")).not.toBeInTheDocument();
  });

  it("shows the order summary", () => {
    setup(makeCart([laptop, 2], [phone, 1]));
    expect(screen.getByText("3 items in your cart")).toBeInTheDocument();
    expect(row("Subtotal")).toHaveTextContent("$250.00");
    expect(row("Shipping")).toHaveTextContent("$5.99");
    expect(row("Estimated tax (10%)")).toHaveTextContent("$25.00");
    expect(row("Total")).toHaveTextContent("$280.99");
    expect(screen.getByText("$750.00")).toBeInTheDocument(); // left for free shipping
  });

  it("changes quantities and stops at 1 and at stock", async () => {
    const user = setup(makeCart([laptop, 1]));
    const item = within(line("Test Laptop"));
    const plus = item.getByRole("button", { name: "Increase quantity" });
    const minus = item.getByRole("button", { name: "Decrease quantity" });

    expect(minus).toBeDisabled();
    await user.click(plus);
    await user.click(plus);
    expect(row("Subtotal")).toHaveTextContent("$300.00");
    expect(plus).toBeDisabled();
    expect(item.getByText("Max stock reached")).toBeInTheDocument();

    await user.click(minus);
    expect(row("Subtotal")).toHaveTextContent("$200.00");
  });

  it("removes an item", async () => {
    const user = setup(makeCart([laptop, 1], [phone, 1]));
    await user.click(within(line("Test Laptop")).getByRole("button", { name: "Remove" }));
    expect(screen.getByTestId("cart")).toHaveTextContent(/^2x1$/);
  });

  it("rejects an unknown coupon", async () => {
    const user = setup(makeCart([laptop, 1]));
    await user.type(screen.getByLabelText("Promo code"), "nope");
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.getByText(/code isn’t valid/)).toBeInTheDocument();
    expect(screen.queryByText(/^Discount/)).not.toBeInTheDocument();
  });

  it("applies a coupon regardless of case and can remove it", async () => {
    const user = setup(makeCart([laptop, 2]));
    await user.type(screen.getByLabelText("Promo code"), " save10 ");
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(row("Discount (SAVE10)")).toHaveTextContent("−$20.00");
    expect(row("Total")).toHaveTextContent("$203.99");

    await user.click(screen.getByRole("button", { name: "Remove coupon" }));
    expect(row("Total")).toHaveTextContent("$225.99");
  });

  it("carries the coupon over to checkout", async () => {
    const user = setup(makeCart([laptop, 2]));
    await user.type(screen.getByLabelText("Promo code"), "SAVE10");
    await user.click(screen.getByRole("button", { name: "Apply" }));
    await user.click(screen.getByRole("button", { name: "Proceed to checkout" }));
    expect(row("Discount (SAVE10)")).toHaveTextContent("−$20.00");
    expect(screen.getByRole("button", { name: "Pay $203.99" })).toBeInTheDocument();
  });
});
