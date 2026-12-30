import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CopyEmailButton from "./CopyEmailButton";

describe("CopyEmailButton", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("copies email address and shows Copied feedback", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(<CopyEmailButton />);

    const button = screen.getByRole("button", { name: /copy nhapeman@gmail\.com/i });
    await user.click(button);

    expect(writeText).toHaveBeenCalledWith("nhapeman@gmail.com");
    expect(screen.getByText("Copied!")).toBeInTheDocument();
  });

  it("renders inline variant cleanly", () => {
    render(<CopyEmailButton variant="inline" />);
    expect(screen.getByRole("button", { name: /copy nhapeman@gmail\.com/i })).toHaveTextContent(
      "Copy"
    );
  });

  it("falls back to execCommand when clipboard API is unavailable", async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, "clipboard", {
      value: undefined,
      configurable: true,
    });
    const execCommand = vi.fn().mockReturnValue(true);
    Object.defineProperty(document, "execCommand", {
      value: execCommand,
      configurable: true,
    });

    render(<CopyEmailButton />);
    await user.click(screen.getByRole("button", { name: /copy nhapeman@gmail\.com/i }));

    expect(execCommand).toHaveBeenCalledWith("copy");
    expect(screen.getByText("Copied!")).toBeInTheDocument();
  });
});
