import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "./page";

describe("Home page", () => {
  it("renders main landmark, skip link, and all core sections", () => {
    render(<Home />);

    expect(screen.getByRole("link", { name: /skip to main content/i })).toHaveAttribute(
      "href",
      "#main-content"
    );
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: "Nathanial Hapeman" })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Experience" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Featured Projects" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Influential Career Reads" })
    ).toBeInTheDocument();
  });
});
