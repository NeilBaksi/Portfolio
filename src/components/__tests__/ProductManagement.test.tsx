import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ProductManagement from "../ProductManagement";
import { CASE_STUDIES, LAB_CARDS } from "../../data/productManagement";

describe("ProductManagement", () => {
  it("renders both case-study cards with a link to each", () => {
    render(<ProductManagement />);
    expect(
      screen.getByRole("heading", { name: /Rituals/i, level: 3 })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Connflix/i, level: 3 })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Team prototype/i })
    ).toHaveAttribute("href", "https://yadavsaloni7.github.io/DPM/");
  });

  it("states what was simulated on every card", () => {
    expect(CASE_STUDIES.length).toBe(2);
    CASE_STUDIES.forEach((c) => expect(c.disclosure.length).toBeGreaterThan(0));
    render(<ProductManagement />);
    expect(screen.getByText(/Simulated research/i)).toBeInTheDocument();
    expect(screen.getByText(/Partly simulated/i)).toBeInTheDocument();
  });

  it("links each Product Lab card to its page on lab.snbaksi.com", () => {
    expect(LAB_CARDS.length).toBe(4);
    render(<ProductManagement />);
    LAB_CARDS.forEach((c) => {
      expect(c.href.startsWith("https://lab.snbaksi.com/")).toBe(true);
      expect(c.disclosure.length).toBeGreaterThan(0);
      expect(
        screen.getByRole("link", {
          name: new RegExp(c.title.slice(0, 20), "i"),
        })
      ).toHaveAttribute("href", c.href);
    });
    expect(screen.getByRole("link", { name: "Product Lab" })).toHaveAttribute(
      "href",
      "https://lab.snbaksi.com/"
    );
  });

  it("has no nested interactive elements inside a card link", () => {
    render(<ProductManagement />);
    document
      .querySelectorAll(".pm__link")
      .forEach((a) =>
        expect(a.querySelector("a, button, details")).toBeNull()
      );
  });
});
