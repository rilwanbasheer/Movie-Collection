import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import LoginPage from "../LoginPage";
import { useAuthStore } from "../../store/authStore";

describe("LoginPage", () => {
  beforeEach(() => {
    localStorage.clear();

    useAuthStore.setState({
      isAuthenticated: false,
      token: null,
    });
  });

  it("displays an error when login fields are empty", () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    fireEvent.submit(screen.getByRole("button", { name: "Login" }).closest("form")!);

    expect(
      screen.getByText("Please enter your username and password.")
    ).toBeInTheDocument();
  });

  it("logs in and redirects to the dashboard with valid fields", () => {
    render(
      <MemoryRouter initialEntries={["/login"]}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<h1>Dashboard Page</h1>} />
        </Routes>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText("Username"), {
      target: { value: "testuser" },
    });

    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "password123" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Login" }));

    expect(
      screen.getByRole("heading", { name: "Dashboard Page" })
    ).toBeInTheDocument();

    expect(localStorage.getItem("authToken")).not.toBeNull();
  });
});
