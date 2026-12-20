import { afterEach, describe, expect, it, vi } from "vitest";
import { act, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import productsList from "../product";
import { admin, customer, signInAs } from "./test/utils";

// Charts draw on <canvas>, which jsdom doesn't support.
vi.mock("react-chartjs-2", () => ({
  Bar: () => null,
  Doughnut: () => null,
  Line: () => null,
  Pie: () => null,
}));

// Keep hold of the root that main.jsx creates so each test can unmount it.
const mounted = vi.hoisted(() => ({ root: null }));
vi.mock("react-dom/client", async (importOriginal) => {
  const actual = await importOriginal();
  const createRoot = (...args) => (mounted.root = actual.createRoot(...args));
  return { ...actual, default: { ...actual.default, createRoot }, createRoot };
});

/** Boots the real entry point, so the provider order in main.jsx is tested too. */
const boot = async (path) => {
  window.history.replaceState(null, "", path);
  document.body.innerHTML = '<div id="root"></div>';
  vi.resetModules();
  await act(async () => {
    await import("./main.jsx");
  });
  return userEvent.setup();
};

afterEach(async () => {
  await act(async () => mounted.root?.unmount());
  document.body.innerHTML = "";
});

describe("app", () => {
  it.each([
    ["/", /./],
    ["/home", "Featured products"],
    ["/shop", "All products"],
    ["/offers", /Today’s deals/],
    ["/cart", "Shopping cart"],
    ["/checkout", "Nothing to check out yet"],
    ["/login", "Welcome back"],
    ["/signup", "Create your account"],
    ["/does-not-exist", "Page not found"],
  ])("renders %s", async (path, heading) => {
    await boot(path);
    expect(screen.getByRole("heading", { name: heading, ...(path === "/" && { level: 1 }) })).toBeInTheDocument();
  });

  it("survives adding to the cart and follows the toast to the cart page", async () => {
    signInAs(customer);
    const [product] = productsList;
    const user = await boot(`/product/${product.id}`);
    await user.click(screen.getByRole("button", { name: "Add to cart" }));
    await user.click(screen.getByRole("link", { name: "View cart" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Shopping cart");
    const items = screen.getByRole("region", { name: "Cart items" });
    expect(within(items).getByText(product.title)).toBeInTheDocument();
  });

  it("shows the dashboard to admins", async () => {
    signInAs(admin);
    await boot("/dashboard");
    expect(
      await screen.findByRole("heading", { name: "Store overview" }, { timeout: 10000 })
    ).toBeInTheDocument();
  });

  it.each([
    ["customers", customer],
    ["visitors", null],
  ])("keeps %s out of the dashboard", async (_who, user) => {
    signInAs(user);
    await boot("/dashboard");
    expect(
      await screen.findByRole("heading", { name: "Welcome back" }, { timeout: 10000 })
    ).toBeInTheDocument();
  });
});
