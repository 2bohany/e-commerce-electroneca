import { describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import productsList from "../../product";
import Navbar from "./Navbar";
import ProductCard from "./ProductCard";
import Products from "./Products";
import Search from "./Search";
import { useToast } from "./Toast";
import {
  admin,
  customer,
  makeCart,
  makeProduct,
  renderWithProviders,
  signInAs,
} from "../test/utils";

describe("ProductCard", () => {
  it("shows the discount and both prices", () => {
    renderWithProviders(() => <ProductCard product={makeProduct()} onAddToCart={() => {}} />);
    expect(screen.getByText("-20%")).toBeInTheDocument();
    expect(screen.getByText("$80.00")).toBeInTheDocument();
    expect(screen.getByText("$100.00")).toBeInTheDocument();
  });

  it("cannot be added when sold out", async () => {
    const onAddToCart = vi.fn();
    renderWithProviders(() => (
      <ProductCard product={makeProduct({ quantity: 0 })} onAddToCart={onAddToCart} />
    ));
    expect(screen.getByText("Sold out")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Add Test Laptop to cart" }));
    expect(onAddToCart).not.toHaveBeenCalled();
  });
});

describe("Products", () => {
  const setup = () => {
    renderWithProviders((store) => (
      <Products products={[makeProduct()]} displayedProductsCount={1} {...store} />
    ));
    return userEvent.setup();
  };

  it("prompts visitors to sign in and closes the prompt on Escape", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: "Add to wishlist" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByTestId("wishlist")).toBeEmptyDOMElement();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("adds to the cart for signed-in customers", async () => {
    signInAs(customer);
    const user = setup();
    await user.click(screen.getByRole("button", { name: "Add Test Laptop to cart" }));
    expect(screen.getByTestId("cart")).toHaveTextContent("1x1");
    expect(screen.getByText("Test Laptop added to cart")).toBeInTheDocument();
  });

  it("toggles the wishlist", async () => {
    signInAs(customer);
    const user = setup();
    await user.click(screen.getByRole("button", { name: "Add to wishlist" }));
    expect(screen.getByTestId("wishlist")).toHaveTextContent("1");
    await user.click(screen.getByRole("button", { name: "Remove from wishlist" }));
    expect(screen.getByTestId("wishlist")).toBeEmptyDOMElement();
  });
});

describe("Search", () => {
  const macbook = productsList.find((p) => p.title === "Apple MacBook Air M2");
  const setup = () => {
    renderWithProviders(() => <Search />);
    return { user: userEvent.setup(), input: screen.getByRole("searchbox") };
  };

  it("ignores case and opens the clicked product", async () => {
    const { user, input } = setup();
    await user.type(input, "macbook air");
    await user.click(screen.getByRole("button", { name: new RegExp(macbook.title) }));
    expect(screen.getByTestId("location")).toHaveTextContent(`/product/${macbook.id}`);
    expect(input).toHaveValue("");
  });

  it("shows at most 8 results and can be driven by keyboard", async () => {
    const { user, input } = setup();
    await user.type(input, "smartphones");
    expect(screen.getAllByRole("option")).toHaveLength(8);
    await user.keyboard("{ArrowDown}{Enter}");
    const second = productsList.filter((p) => p.category === "Smartphones")[1];
    expect(screen.getByTestId("location")).toHaveTextContent(`/product/${second.id}`);
  });

  it("says when nothing matches and closes on Escape or an outside click", async () => {
    const { user, input } = setup();
    await user.type(input, "zzzz");
    expect(screen.getByText(/No products match/)).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByText(/No products match/)).not.toBeInTheDocument();

    await user.type(input, "z");
    expect(screen.getByText(/No products match/)).toBeInTheDocument();
    await user.click(document.body);
    expect(screen.queryByText(/No products match/)).not.toBeInTheDocument();
  });
});

describe("Toast", () => {
  function Trigger({ duration }) {
    const { notify } = useToast();
    const action = { to: "/cart", label: "View cart" };
    return <button onClick={() => notify("Saved", { duration, action })}>notify</button>;
  }

  it("disappears after its duration", async () => {
    renderWithProviders(() => <Trigger duration={100} />);
    await userEvent.click(screen.getByText("notify"));
    expect(screen.getByText("Saved")).toBeInTheDocument();
    await vi.waitFor(() => expect(screen.queryByText("Saved")).not.toBeInTheDocument());
  });

  it("follows its action link and closes", async () => {
    renderWithProviders(() => <Trigger />);
    await userEvent.click(screen.getByText("notify"));
    await userEvent.click(screen.getByRole("link", { name: "View cart" }));
    expect(screen.getByTestId("location")).toHaveTextContent("/cart");
    await vi.waitFor(() => expect(screen.queryByText("Saved")).not.toBeInTheDocument());
  });

  it("keeps at most three on screen", async () => {
    renderWithProviders(() => <Trigger />);
    for (let i = 0; i < 5; i++) await userEvent.click(screen.getByText("notify"));
    await vi.waitFor(() => expect(screen.getAllByText("Saved")).toHaveLength(3));
  });
});

describe("Navbar", () => {
  const setup = (options) => {
    renderWithProviders((store) => <Navbar {...store} />, options);
    return userEvent.setup();
  };

  it("links admins to the dashboard", () => {
    signInAs(admin);
    setup();
    expect(screen.getByRole("link", { name: "Dashboard" })).toBeInTheDocument();
  });

  it("hides the dashboard link from customers", () => {
    signInAs(customer);
    setup();
    expect(screen.queryByRole("link", { name: "Dashboard" })).not.toBeInTheDocument();
  });

  it("edits the cart from its menu", async () => {
    const user = setup({ cart: makeCart([makeProduct(), 1]) });
    await user.click(screen.getByRole("button", { name: "Cart, 1 items" }));
    await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    expect(screen.getByTestId("cart")).toHaveTextContent("1x2");
    await user.click(screen.getByRole("button", { name: "Remove Test Laptop" }));
    expect(screen.getByText("Your cart is empty")).toBeInTheDocument();
  });

  const signOut = async () => {
    signInAs(customer);
    const user = setup({ cart: makeCart([makeProduct(), 1]), wishlist: [makeProduct()] });
    await user.click(screen.getByRole("button", { name: "Account menu" }));
    await user.click(screen.getByRole("button", { name: "Sign out" }));
  };

  it("signs out and clears the cart", async () => {
    await signOut();
    expect(screen.getByTestId("location")).toHaveTextContent("/login");
    expect(screen.getByTestId("cart")).toBeEmptyDOMElement();
    expect(localStorage.getItem("currentUser")).toBe("null");
  });

  it("clears the wishlist on sign out", async () => {
    await signOut();
    expect(screen.getByTestId("wishlist")).toBeEmptyDOMElement();
  });
});
