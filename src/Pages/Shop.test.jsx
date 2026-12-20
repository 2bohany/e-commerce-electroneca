import { describe, expect, it, vi } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Shop from "./Shop";
import Offers from "./Offers";
import { makeProduct, renderWithProviders } from "../test/utils";

const products = [
  makeProduct({
    id: 1, title: "Laptop", price: 1000, offerPrice: 900,
    rating: { rate: 4, count: 5 },
  }),
  makeProduct({
    id: 2, title: "Budget Phone", category: "Smartphones", price: 200, offerPrice: undefined,
    rating: { rate: 3, count: 90 },
  }),
  makeProduct({
    id: 3, title: "Flagship Phone", category: "Smartphones", price: 1200, offerPrice: 600, quantity: 0,
    rating: { rate: 5, count: 40 },
  }),
];

const titles = () =>
  screen.queryAllByRole("article").map((card) => within(card).getByRole("img").alt);

const setup = (route = "/shop") => {
  renderWithProviders((store) => <Shop allProducts={products} {...store} />, { route });
  return userEvent.setup();
};

describe("Shop", () => {
  it("lists every product by default", () => {
    setup();
    expect(titles()).toEqual(["Laptop", "Budget Phone", "Flagship Phone"]);
  });

  it("starts filtered when the URL has a category", () => {
    setup("/shop?category=Smartphones");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Smartphones");
    expect(titles()).toEqual(["Budget Phone", "Flagship Phone"]);
  });

  it("writes the chosen category to the URL and clears it again", async () => {
    const user = setup();
    await user.click(screen.getByRole("radio", { name: /Smartphones/ }));
    expect(screen.getByTestId("location")).toHaveTextContent("/shop?category=Smartphones");
    expect(titles()).toEqual(["Budget Phone", "Flagship Phone"]);

    await user.click(screen.getByRole("button", { name: "Clear all" }));
    expect(screen.getByTestId("location")).toHaveTextContent(/^\/shop$/);
    expect(titles()).toHaveLength(3);
  });

  it("changes category after another filter without React errors", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const user = setup();
    await user.click(screen.getByRole("checkbox", { name: "In stock only" }));
    await user.click(screen.getByRole("radio", { name: /Smartphones/ }));
    expect(titles()).toEqual(["Budget Phone"]);
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("hides sold-out products on request", async () => {
    const user = setup();
    await user.click(screen.getByRole("checkbox", { name: "In stock only" }));
    expect(titles()).toEqual(["Laptop", "Budget Phone"]);
  });

  it("filters on the price actually charged", async () => {
    const user = setup();
    const min = screen.getByLabelText(/^Min/);
    await user.clear(min);
    await user.type(min, "700");
    expect(titles()).toEqual(["Laptop"]);
  });

  it.each([
    ["Price: low to high", ["Budget Phone", "Flagship Phone", "Laptop"]],
    ["Price: high to low", ["Laptop", "Flagship Phone", "Budget Phone"]],
    ["Top rated", ["Flagship Phone", "Laptop", "Budget Phone"]],
    ["Most reviewed", ["Budget Phone", "Flagship Phone", "Laptop"]],
  ])("sorts by %s", async (label, expected) => {
    const user = setup();
    await user.selectOptions(screen.getByRole("combobox", { name: "Sort by" }), label);
    expect(titles()).toEqual(expected);
  });

  it("offers a reset when nothing matches", async () => {
    const user = setup("/shop?category=Cameras");
    expect(screen.getByText("No products found")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Clear all filters" }));
    expect(titles()).toHaveLength(3);
  });
});

describe("Offers", () => {
  it("lists only discounted products, biggest saving first", () => {
    renderWithProviders((store) => <Offers allProducts={products} {...store} />);
    expect(titles()).toEqual(["Flagship Phone", "Laptop"]);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("save up to 50%");
  });
});
