import { describe, it, expect } from "vitest";
import { experience, education } from "./experience";
import { projects } from "./projects";
import { books } from "./books";

describe("Data exports", () => {
  it("should export experience array with structured groups", () => {
    expect(Array.isArray(experience)).toBe(true);
    expect(experience.length).toBeGreaterThan(0);

    const firstExperience = experience[0];
    expect(firstExperience).toHaveProperty("id");
    expect(firstExperience).toHaveProperty("company");
    expect(firstExperience).toHaveProperty("position");
    expect(firstExperience).toHaveProperty("period");
    expect(firstExperience).toHaveProperty("summary");
    expect(Array.isArray(firstExperience.groups)).toBe(true);
    expect(firstExperience.groups.length).toBeGreaterThan(0);
  });

  it("should export education array", () => {
    expect(Array.isArray(education)).toBe(true);
    expect(education.length).toBeGreaterThan(0);
    expect(education[0]).toHaveProperty("institution");
    expect(education[0]).toHaveProperty("degree");
    expect(education[0]).toHaveProperty("period");
  });

  it("should export projects array", () => {
    expect(Array.isArray(projects)).toBe(true);
    expect(projects.length).toBeGreaterThan(0);

    const firstProject = projects[0];
    expect(firstProject).toHaveProperty("id");
    expect(firstProject).toHaveProperty("title");
    expect(firstProject).toHaveProperty("description");
  });

  it("should export books array with accurate metadata", () => {
    expect(Array.isArray(books)).toBe(true);
    expect(books.length).toBeGreaterThan(0);

    const firstBook = books[0];
    expect(firstBook).toHaveProperty("title");
    expect(firstBook).toHaveProperty("author");
    expect(firstBook).toHaveProperty("coverUrl");

    const appleInChina = books.find((b) => b.title === "Apple in China");
    expect(appleInChina?.author).toBe("Patrick McGee");
  });
});
