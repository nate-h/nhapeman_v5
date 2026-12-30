import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Experience from "./Experience";

describe("Experience", () => {
  it("renders work history and education", () => {
    render(<Experience />);

    expect(screen.getByRole("heading", { level: 2, name: "Experience" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Anduril Industries" })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "HRL Laboratories" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Applied Invention" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "University of California, Riverside" })
    ).toBeInTheDocument();
  });
});
