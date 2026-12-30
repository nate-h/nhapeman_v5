import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Navbar from "./Navbar";

describe("Navbar", () => {
  it("should render without crashing", () => {
    render(<Navbar />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("should render all navigation links", () => {
    render(<Navbar />);
    expect(screen.getAllByText("Home").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Experience").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Projects").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Books").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Resume").length).toBeGreaterThan(0);
  });

  it("should toggle mobile menu and close on Escape", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const menuButton = screen.getByRole("button", { name: /toggle menu/i });
    expect(menuButton).toBeInTheDocument();

    // Mobile menu should not be visible initially
    expect(screen.getAllByText("Home").length).toBe(1);

    // Click to open
    await user.click(menuButton);
    expect(screen.getAllByText("Home").length).toBe(2);

    // Escape closes mobile menu and restores focus to the toggle button
    await user.keyboard("{Escape}");
    expect(screen.getAllByText("Home").length).toBe(1);
    expect(menuButton).toHaveFocus();
  });

  it("should update style on scroll and smooth-scroll anchor clicks", async () => {
    const user = userEvent.setup();
    const scrollIntoView = vi.fn();
    const target = document.createElement("section");
    target.id = "experience";
    target.scrollIntoView = scrollIntoView;
    document.body.appendChild(target);

    render(<Navbar />);

    Object.defineProperty(window, "scrollY", { value: 120, configurable: true });
    fireEvent.scroll(window);
    expect(screen.getByRole("navigation").className).toContain("bg-slate-950/95");

    await user.click(screen.getByRole("link", { name: "Experience" }));
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth" });

    document.body.removeChild(target);
  });

  it("should render logo image", () => {
    render(<Navbar />);
    const logo = screen.getByAltText("NH Logo");
    expect(logo).toBeInTheDocument();
  });
});
