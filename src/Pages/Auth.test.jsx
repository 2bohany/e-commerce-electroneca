import { describe, expect, it } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Login from "./Login";
import SignUp from "./SignUp";
import { customer, renderWithProviders } from "../test/utils";

const path = () => screen.getByTestId("location").textContent;

describe("Login", () => {
  const signIn = async (username, password) => {
    const user = userEvent.setup();
    renderWithProviders(() => <Login />, { route: "/login" });
    await user.type(screen.getByLabelText("Username"), username);
    await user.type(screen.getByLabelText("Password"), password);
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    return user;
  };

  it("keeps the button disabled until both fields are filled", async () => {
    const user = userEvent.setup();
    renderWithProviders(() => <Login />);
    const button = screen.getByRole("button", { name: "Sign in" });
    expect(button).toBeDisabled();
    await user.type(screen.getByLabelText("Username"), "sara");
    expect(button).toBeDisabled();
    await user.type(screen.getByLabelText("Password"), "x");
    expect(button).toBeEnabled();
  });

  it("rejects wrong credentials and clears the error on the next keystroke", async () => {
    const user = await signIn("admin", "wrong");
    expect(screen.getByRole("alert")).toHaveTextContent("Incorrect username or password.");
    expect(path()).toBe("/login");
    await user.type(screen.getByLabelText("Password"), "1");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("sends an admin to the dashboard", async () => {
    await signIn("admin", "admin123");
    expect(path()).toBe("/dashboard");
    expect(JSON.parse(localStorage.getItem("currentUser")).role).toBe("admin");
  });

  it("sends a customer to the home page", async () => {
    localStorage.setItem("users", JSON.stringify([customer]));
    await signIn(customer.username, customer.password);
    expect(path()).toBe("/home");
  });

  it("toggles password visibility", async () => {
    const user = userEvent.setup();
    renderWithProviders(() => <Login />);
    const input = screen.getByLabelText("Password");
    expect(input).toHaveAttribute("type", "password");
    await user.click(screen.getByRole("button", { name: "Show password" }));
    expect(input).toHaveAttribute("type", "text");
  });
});

describe("SignUp", () => {
  const valid = {
    username: "omar",
    email: "omar@example.com",
    password: "Pass1!",
    confirm: "Pass1!",
  };

  const submit = async (overrides = {}) => {
    const user = userEvent.setup();
    const values = { ...valid, ...overrides };
    renderWithProviders(() => <SignUp />, { route: "/signup" });
    for (const [label, value] of [
      ["Username", values.username],
      ["Email", values.email],
      ["Password", values.password],
      ["Confirm password", values.confirm],
    ]) {
      if (value) await user.type(screen.getByLabelText(label), value);
    }
    await user.click(screen.getByRole("button", { name: "Create account" }));
  };

  it.each([
    ["an empty field", { email: "" }, "Please fill in all fields."],
    ["a short password", { password: "a1!", confirm: "a1!" }, "at least 5 characters"],
    ["a password without a number", { password: "Password!", confirm: "Password!" }, "a number"],
    ["a password without a symbol", { password: "Password1", confirm: "Password1" }, "a symbol"],
    ["mismatched passwords", { confirm: "Other1!" }, "Passwords do not match."],
    ["a username that is taken", { username: "admin" }, "already exists"],
  ])("rejects %s", async (_case, overrides, message) => {
    await submit(overrides);
    expect(screen.getByRole("alert")).toHaveTextContent(message);
    expect(path()).toBe("/signup");
  });

  it("rejects an email that is taken", async () => {
    localStorage.setItem("users", JSON.stringify([{ ...customer, email: valid.email }]));
    await submit();
    expect(screen.getByRole("alert")).toHaveTextContent("already exists");
  });

  it("stores the account and continues to sign in", async () => {
    await submit();
    expect(
      await screen.findByText(/Account created/, {}, { timeout: 3000 })
    ).toBeInTheDocument();
    await waitFor(() => expect(path()).toBe("/login"));
    expect(JSON.parse(localStorage.getItem("users"))).toContainEqual(
      expect.objectContaining({ username: "omar", email: "omar@example.com" })
    );
  });
});
