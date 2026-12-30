import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Books from "./Books";

describe("Books", () => {
  it("renders books with properly encoded Google Books URLs", () => {
    render(<Books />);

    const link = screen.getByRole("link", { name: /turn the ship around!/i });
    expect(link).toHaveAttribute("href", expect.stringContaining("Turn%20the%20Ship%20Around!"));
  });

  it("keeps scroll buttons mounted and scrolls the container on click", async () => {
    const user = userEvent.setup();
    const { container } = render(<Books />);

    const scrollContainer = container.querySelector(".overflow-x-auto") as HTMLElement;
    const scrollTo = vi.fn();
    scrollContainer.scrollTo = scrollTo;
    Object.defineProperty(scrollContainer, "scrollWidth", { value: 2000, configurable: true });
    Object.defineProperty(scrollContainer, "clientWidth", { value: 500, configurable: true });
    Object.defineProperty(scrollContainer, "scrollLeft", {
      value: 100,
      writable: true,
      configurable: true,
    });

    fireEvent.scroll(scrollContainer);

    const leftBtn = screen.getByRole("button", { name: /scroll books left/i });
    const rightBtn = screen.getByRole("button", { name: /scroll books right/i });

    expect(leftBtn).toHaveAttribute("type", "button");
    expect(rightBtn).toHaveAttribute("type", "button");

    await user.click(rightBtn);
    await user.click(leftBtn);
    expect(scrollTo).toHaveBeenCalledTimes(2);
  });
});
