import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Projects from "./Projects";

describe("Projects", () => {
  it("renders all projects directly in the grid", () => {
    render(<Projects />);

    expect(screen.getByRole("button", { name: "Whirling" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pacman Remake" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Minesweeper Remake" })).toBeInTheDocument();
  });

  it("opens an accessible dialog on click and closes on Escape", async () => {
    const user = userEvent.setup();
    render(<Projects />);

    await user.click(screen.getByRole("button", { name: "Whirling" }));

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute("aria-modal", "true");

    // Shift+Tab from the initial close button wraps to the last focusable link inside the modal
    const closeBtn = screen.getByRole("button", { name: "Close project details" });
    expect(closeBtn).toHaveFocus();
    await user.keyboard("{Shift>}{Tab}{/Shift}");
    expect(dialog.contains(document.activeElement)).toBe(true);
    expect(document.activeElement).not.toBe(closeBtn);

    // Tab from the last focusable link wraps back to the close button
    await user.keyboard("{Tab}");
    expect(closeBtn).toHaveFocus();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
