import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Books from "./Books";

describe("Books", () => {
  it("renders books with properly encoded Google Books URLs", () => {
    render(<Books />);

    const link = screen.getByRole("link", { name: /turn the ship around!/i });
    expect(link).toHaveAttribute("href", expect.stringContaining("Turn%20the%20Ship%20Around!"));
  });

  it("keeps scroll buttons mounted with explicit button type", () => {
    render(<Books />);

    const leftBtn = screen.getByRole("button", { name: /scroll books left/i });
    const rightBtn = screen.getByRole("button", { name: /scroll books right/i });

    expect(leftBtn).toHaveAttribute("type", "button");
    expect(rightBtn).toHaveAttribute("type", "button");
  });
});
