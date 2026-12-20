import { describe, expect, it } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Route, Routes } from "react-router-dom";
import Checkout from "./CheckoutPage";
import CheckoutSuccess from "./CheckoutSuccessPage";
import { makeCart, makeProduct, renderWithProviders } from "../test/utils";

const setup = (cart = makeCart([makeProduct({ price: 200, offerPrice: undefined }), 1])) => {
  renderWithProviders(
    (store) => (
      <Routes>
        <Route path="/checkout" element={<Checkout {...store} />} />
        <Route path="/checkout/success" element={<CheckoutSuccess {...store} />} />
      </Routes>
    ),
    { route: "/checkout", cart }
  );
  return userEvent.setup();
};

const fillContactAndAddress = async (user) => {
  // Scoped to the form: the footer newsletter also has an "Email address" field.
  const form = within(document.getElementById("checkout-form"));
  for (const [label, value] of [
    ["Email address", "sara@example.com"],
    ["Phone number", "01000000000"],
    ["First name", "Sara"],
    ["Last name", "Ali"],
    ["Street address", "1 Nile St"],
    ["City", "Cairo"],
    ["State / region", "Cairo"],
    ["ZIP / postal code", "11511"],
  ]) {
    await user.type(form.getByLabelText(label), value);
  }
  await user.selectOptions(form.getByLabelText("Country"), "EG");
};

const payButton = () => screen.getByRole("button", { name: /^Pay \$/ });

describe("Checkout", () => {
  it("asks for products when the cart is empty", () => {
    setup([]);
    expect(screen.getByText("Nothing to check out yet")).toBeInTheDocument();
  });

  it("formats card details while typing", async () => {
    const user = setup();
    await user.type(screen.getByLabelText("Card number"), "4242abcd42424242424299");
    await user.type(screen.getByLabelText("Expiry date"), "1228");
    await user.type(screen.getByLabelText("CVC"), "12a345");
    expect(screen.getByLabelText("Card number")).toHaveValue("4242 4242 4242 4242");
    expect(screen.getByLabelText("Expiry date")).toHaveValue("12/28");
    expect(screen.getByLabelText("CVC")).toHaveValue("1234");
  });

  it("rejects an impossible expiry month", async () => {
    const user = setup();
    await user.type(screen.getByLabelText("Expiry date"), "1328");
    expect(screen.getByLabelText("Expiry date")).toBeInvalid();
  });

  it("only asks for card details when paying by card", async () => {
    const user = setup();
    expect(screen.getByLabelText("Card number")).toBeRequired();
    await user.click(screen.getByRole("radio", { name: /Cash on delivery/ }));
    expect(screen.queryByLabelText("Card number")).not.toBeInTheDocument();
  });

  it("does not place an order with missing details", async () => {
    const user = setup();
    await user.click(payButton());
    expect(payButton()).toBeEnabled();
    expect(screen.getByTestId("location")).toHaveTextContent(/^\/checkout$/);
  });

  it("places the order, empties the cart and shows a confirmation", async () => {
    const user = setup();
    await fillContactAndAddress(user);
    await user.click(screen.getByRole("radio", { name: /Cash on delivery/ }));
    await user.click(payButton());
    expect(screen.getByRole("button", { name: /Placing order/ })).toBeDisabled();

    expect(
      await screen.findByRole("heading", { name: "Thank you, Sara!" }, { timeout: 3000 })
    ).toBeInTheDocument();
    expect(screen.getByText("$225.99")).toBeInTheDocument();
    expect(screen.getByText("sara@example.com")).toBeInTheDocument();
    expect(screen.getByText(/^EL-\d{6}$/)).toBeInTheDocument();
    expect(screen.getByTestId("cart")).toBeEmptyDOMElement();
  });
});

describe("CheckoutSuccess", () => {
  it("still renders when opened directly", () => {
    renderWithProviders((store) => <CheckoutSuccess {...store} />);
    expect(screen.getByRole("heading", { name: "Thank you!" })).toBeInTheDocument();
    expect(screen.getByText("—")).toBeInTheDocument();
  });
});
