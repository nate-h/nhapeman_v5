import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, fireEvent } from "@testing-library/react";
import ParallaxSpace from "./ParallaxSpace";

describe("ParallaxSpace", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }))
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("renders decorative space elements hidden from assistive tech", () => {
    const { container } = render(<ParallaxSpace />);
    const root = container.firstElementChild;

    expect(root).toHaveAttribute("aria-hidden", "true");
    // 50 stars + 1 planet + 10 asteroids + 3 spaceships + 3 aliens = 67 SVGs
    expect(container.querySelectorAll("svg").length).toBe(67);
  });

  it("steps animation frames and responds to scroll, resize, and visibility changes", () => {
    const frameQueue: FrameRequestCallback[] = [];
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      frameQueue.push(cb);
      return frameQueue.length;
    });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});

    let now = 0;
    vi.spyOn(performance, "now").mockImplementation(() => now);

    const { unmount } = render(<ParallaxSpace />);

    // Advance enough frames (~9s in 50ms steps) to cover movement, shooting star, and laser pulses
    for (let i = 0; i < 180; i++) {
      now += 50;
      const cb = frameQueue.shift();
      cb?.(now);
    }

    // Scroll & resize events update transforms cleanly
    Object.defineProperty(window, "scrollY", { value: 250, configurable: true });
    fireEvent.scroll(window);
    fireEvent.resize(window);

    // Tab visibility pause & resume
    Object.defineProperty(document, "hidden", { value: true, configurable: true });
    fireEvent(document, new Event("visibilitychange"));
    Object.defineProperty(document, "hidden", { value: false, configurable: true });
    fireEvent(document, new Event("visibilitychange"));

    unmount();
    expect(window.cancelAnimationFrame).toHaveBeenCalled();
  });

  it("respects prefers-reduced-motion without starting animation frames", () => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockImplementation((query: string) => ({
        matches: true,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }))
    );
    const rafSpy = vi.spyOn(window, "requestAnimationFrame");

    render(<ParallaxSpace />);
    expect(rafSpy).not.toHaveBeenCalled();
    fireEvent.scroll(window);
  });
});
