import { describe, expect, it } from "vitest";

import { categoryFilters, contactEmail, portfolioProjects, portfolioTools } from "@/lib/portfolio-data";

describe("portfolio content", () => {
  it("includes all 12 real Behance projects with working project links and covers", () => {
    expect(portfolioProjects.map((project) => project.title)).toEqual([
      "K12 Hunar - Connecting Students With Opportunities",
      "Smart Canteen App – UX Case Study",
      "Sahaara Designing a Calm Digital Companion",
      "Micro Interaction Exploration | Motion UI",
      "Amora - Postpartum App Design",
      "Revia — Vinyl Store Landing Page UI/UX Design",
      "BharatPe Merchant App Redesign | UX Case Study",
      "Bhakti Cure – Community Healthcare Website Case Study",
      "El Nido Edu Play",
      "RāgaNova | Music Website UI/UX",
      "E-Sports Poster Design",
      "Men's accessories",
    ]);
    expect(portfolioProjects).toHaveLength(12);
    expect(portfolioProjects.every((project) => project.href.startsWith("https://www.behance.net/gallery/"))).toBe(
      true,
    );
    expect(portfolioProjects.every((project) => project.cover.startsWith("/__l5e/assets-v1/"))).toBe(true);
  });

  it("provides all five requested filters and keeps categories grounded in published work", () => {
    expect(categoryFilters).toEqual([
      "UI/UX Design",
      "Graphic Design",
      "Branding & Visual Identity",
      "Motion & Experiments",
      "All Projects",
    ]);
    expect(portfolioProjects.filter((project) => project.category === "UI/UX Design")).toHaveLength(9);
    expect(portfolioProjects.filter((project) => project.category === "Graphic Design")).toHaveLength(1);
    expect(portfolioProjects.filter((project) => project.category === "Motion & Experiments")).toHaveLength(1);
    expect(portfolioProjects.filter((project) => project.category === "Branding & Visual Identity")).toHaveLength(1);
  });

  it("keeps Bhakti Cure under Branding & Visual Identity with its original Behance link", () => {
    const bhaktiCure = portfolioProjects.find((project) => project.title === "Bhakti Cure – Community Healthcare Website Case Study");

    expect(bhaktiCure?.category).toBe("Branding & Visual Identity");
    expect(bhaktiCure?.href).toBe(
      "https://www.behance.net/gallery/241592123/Bhakti-Cure-Community-Healthcare-Website-Case-Study",
    );
    expect(bhaktiCure?.cover.startsWith("/__l5e/assets-v1/")).toBe(true);
  });

  it("uses the requested portfolio contact email", () => {
    expect(contactEmail).toBe("aditikatore4@gmail.com");
  });

  it("lists the requested design tools", () => {
    expect(portfolioTools).toEqual([
      "Figma",
      "Adobe Illustrator (AI)",
      "Adobe Photoshop (PS)",
      "Adobe InDesign",
      "Adobe After Effects",
      "Jitter",
    ]);
  });
});