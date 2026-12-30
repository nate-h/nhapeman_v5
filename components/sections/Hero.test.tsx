import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Hero from "./Hero";

describe("Hero", () => {
  it("renders name, title, and primary links", () => {
    render(<Hero />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Nathanial Hapeman" })
    ).toBeInTheDocument();
    expect(screen.getByText("Senior Software Engineer")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /resume/i })).toHaveAttribute("href", "/resume.pdf");
    expect(screen.getByRole("link", { name: /view experience/i })).toHaveAttribute(
      "href",
      "#experience"
    );
    expect(screen.getByRole("button", { name: /copy nhapeman@gmail\.com/i })).toBeInTheDocument();
  });
});
