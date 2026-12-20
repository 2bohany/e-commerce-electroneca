import { describe, expect, it } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Link, Route, Routes } from "react-router-dom";
import productsList from "../../product";
import ProductDetails from "./ProductDetails";
import { customer, makeCart, renderWithProviders, signInAs } from "../test/utils";

const [product, nextProduct] = productsList;

const setup = ({ id = product.id, signedIn = true, cart } = {}) => {
  if (signedIn) signInAs(customer);
  renderWithProviders(
    (store) => (
      <>
        <Link to={`/product/${nextProduct.id}`}>next product</Link>
        <Routes>
          <Route path="/product/:id" element={<ProductDetails {...store} />} />
          <Route path="*" element={null} />
        </Routes>
      </>
    ),
    { route: `/product/${id}`, cart }
  );
  return userEvent.setup();
};

const cart = () => screen.getByTestId("cart");

describe("ProductDetails", () => {
  it("shows the product and related items from the same category", () => {
    setup();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(product.title);
    const related = screen
      .getAllByRole("article")
      .map((card) => within(card).getByRole("img").alt);
    expect(related).toHaveLength(4);
    expect(related).not.toContain(product.title);
    related.forEach((title) =>
      expect(productsList.find((p) => p.title === title).category).toBe(product.category)
    );
  });

  it.each(["99999", "abc"])("shows a not-found message for id %s", (id) => {
    setup({ id });
    expect(screen.getByRole("heading", { name: "Product not found" })).toBeInTheDocument();
  });

  it("adds the chosen quantity to the cart", async () => {
    const user = setup();
    const plus = screen.getByRole("button", { name: "Increase quantity" });
    await user.click(plus);
    await user.click(plus);
    await user.click(screen.getByRole("button", { name: "Add to cart" }));
    expect(cart()).toHaveTextContent(`${product.id}x3`);
  });

  it("limits the quantity to stock", async () => {
    const user = setup();
    const quantity = screen.getByRole("spinbutton", { name: "Quantity" });
    await user.type(quantity, "999");
    expect(quantity).toHaveValue(product.quantity);
    expect(screen.getByRole("button", { name: "Increase quantity" })).toBeDisabled();
  });

  it("buys exactly the chosen quantity and goes to checkout", async () => {
    const user = setup({ cart: makeCart([product, 4]) });
    await user.click(screen.getByRole("button", { name: "Buy now" }));
    expect(cart()).toHaveTextContent(`${product.id}x1`);
    expect(screen.getByTestId("location")).toHaveTextContent("/checkout");
  });

  it("saves to and removes from the wishlist", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: "Save to wishlist" }));
    expect(screen.getByTestId("wishlist")).toHaveTextContent(String(product.id));
    await user.click(screen.getByRole("button", { name: "Saved" }));
    expect(screen.getByTestId("wishlist")).toBeEmptyDOMElement();
  });

  it("asks visitors to sign in before adding to the cart", async () => {
    const user = setup({ signedIn: false });
    await user.click(screen.getByRole("button", { name: "Add to cart" }));
    expect(screen.getByRole("dialog", { name: "Sign in to continue" })).toBeInTheDocument();
    expect(cart()).toBeEmptyDOMElement();
  });
});

describe("reviews", () => {
  const writeReview = async (user) => {
    await user.click(screen.getByRole("tab", { name: /Reviews/ }));
    await user.click(screen.getByRole("radio", { name: "4 stars" }));
    await user.type(screen.getByLabelText("Your review"), "Works great");
    await user.click(screen.getByRole("button", { name: "Submit review" }));
  };

  it("requires signing in", async () => {
    const user = setup({ signedIn: false });
    await user.click(screen.getByRole("tab", { name: /Reviews/ }));
    expect(screen.queryByLabelText("Your review")).not.toBeInTheDocument();
  });

  it("publishes a review that can then be edited", async () => {
    const user = setup();
    await writeReview(user);
    expect(screen.getByText("Works great")).toBeInTheDocument();
    expect(screen.getByText(/your review has been submitted/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Edit" }));
    const box = screen.getByDisplayValue("Works great");
    await user.clear(box);
    await user.type(box, "Changed my mind");
    await user.click(screen.getByRole("button", { name: "Save changes" }));
    expect(screen.getByText("Changed my mind")).toBeInTheDocument();
  });

  it("lets the customer review a second product", async () => {
    const user = setup();
    await writeReview(user);
    await user.click(screen.getByRole("link", { name: "next product" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(nextProduct.title);
    await user.click(screen.getByRole("tab", { name: /Reviews/ }));
    expect(screen.queryByLabelText("Your review")).toBeInTheDocument();
  });
});
