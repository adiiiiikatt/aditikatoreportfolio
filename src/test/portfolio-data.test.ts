import { describe, expect, it } from "vitest";

import {
  categoryFilters,
  personalPhotos,
  portfolioProjects,
  projectMatchesFilter,
  siteIdentity,
} from "@/lib/portfolio-data";

describe("portfolio content", () => {
  it("includes all 12 real Behance projects with original titles, URLs, and covers", () => {
    expect(portfolioProjects.map((project) => project.title)).toEqual([
      "K12 Hunar – Connecting Students With Opportunities",
      "Smart Canteen App – UX Case Study",
      "Sahaara – Designing a Calm Digital Companion",
      "Amora – Postpartum App Design",
      "Revia – Vinyl Store Landing Page UI/UX Design",
      "BharatPe Merchant App Redesign – UX Case Study",
      "Bhakti Cure – Community Healthcare Website",
      "El Nido – Edu Play",
      "RāgaNova – Music Website UI/UX",
      "Micro Interaction Exploration – Motion UI",
      "E-Sports Poster Design",
      "Men's Accessories",
    ]);
    expect(portfolioProjects).toHaveLength(12);
    expect(
      portfolioProjects.every((project) =>
        project.href.startsWith("https://www.behance.net/gallery/"),
      ),
    ).toBe(true);
    expect(
      portfolioProjects.every((project) => project.cover.startsWith("/__l5e/assets-v1/")),
    ).toBe(true);
    expect(portfolioProjects.some((project) => project.featured)).toBe(true);
  });

  it("provides all five requested filters and assigns categories accurately", () => {
    expect(categoryFilters).toEqual([
      "All Projects",
      "UI/UX Design",
      "Graphic Design",
      "Branding & Visual Identity",
      "Motion & Experiments",
    ]);
    expect(
      portfolioProjects.filter((project) => projectMatchesFilter(project, "All Projects")),
    ).toHaveLength(12);
    expect(
      portfolioProjects.filter((project) => projectMatchesFilter(project, "UI/UX Design")),
    ).toHaveLength(11);
    expect(
      portfolioProjects.filter((project) => projectMatchesFilter(project, "Graphic Design")),
    ).toHaveLength(2);
    expect(
      portfolioProjects.filter((project) => projectMatchesFilter(project, "Motion & Experiments")),
    ).toHaveLength(1);
    expect(
      portfolioProjects.filter((project) =>
        projectMatchesFilter(project, "Branding & Visual Identity"),
      ),
    ).toHaveLength(0);
  });

  it("includes personal photographs and contact details", () => {
    expect(personalPhotos).toHaveLength(5);
    expect(siteIdentity.email).toBe("aditikatore4@gmail.com");
    expect(siteIdentity.behanceUrl).toBe("https://www.behance.net/aditikatore26");
    expect(siteIdentity.linkedinUrl).toBe(
      "https://www.linkedin.com/in/aditi-katore-2ab6aa353/",
    );
  });
});
