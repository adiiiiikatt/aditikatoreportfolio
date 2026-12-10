import amoraCover from "@/assets/amora.png.asset.json";
import bhaktiCureCover from "@/assets/bhakti-cure.png.asset.json";
import bharatPeCover from "@/assets/bharatpe.jpg.asset.json";
import elNidoCover from "@/assets/el-nido.jpg.asset.json";
import esportsCover from "@/assets/esports.png.asset.json";
import k12HunarCover from "@/assets/k12-hunar.png.asset.json";
import mensAccessoriesCover from "@/assets/mens-accessories.jpg.asset.json";
import microInteractionCover from "@/assets/micro-interaction.png.asset.json";
import ragaNovaCover from "@/assets/raganova.jpg.asset.json";
import reviaCover from "@/assets/revia.jpg.asset.json";
import sahaaraCover from "@/assets/sahaara.jpg.asset.json";
import smartCanteenCover from "@/assets/smart-canteen.png.asset.json";

export const categoryFilters = [
  "UI/UX Design",
  "Graphic Design",
  "Branding & Visual Identity",
  "Motion & Experiments",
  "All Projects",
] as const;

export type ProjectFilter = (typeof categoryFilters)[number];
export type ProjectCategory = Exclude<ProjectFilter, "All Projects">;

export type PortfolioProject = {
  title: string;
  category: ProjectCategory;
  href: string;
  cover: string;
};

export const contactEmail: string | null = "aditikatore4@gmail.com";

export const portfolioTools = [
  "Figma",
  "Adobe Illustrator (AI)",
  "Adobe Photoshop (PS)",
  "Adobe InDesign",
  "Adobe After Effects",
  "Jitter",
] as const;

export const portfolioProjects: PortfolioProject[] = [
  {
    title: "K12 Hunar - Connecting Students With Opportunities",
    category: "UI/UX Design",
    href: "https://www.behance.net/gallery/256477961/K12-Hunar-Connecting-Students-With-Opportunities",
    cover: k12HunarCover.url,
  },
  {
    title: "Smart Canteen App – UX Case Study",
    category: "UI/UX Design",
    href: "https://www.behance.net/gallery/253327863/Smart-Canteen-App-UX-Case-Study",
    cover: smartCanteenCover.url,
  },
  {
    title: "Sahaara Designing a Calm Digital Companion",
    category: "UI/UX Design",
    href: "https://www.behance.net/gallery/247577075/Sahaara-Designing-a-Calm-Digital-Companion",
    cover: sahaaraCover.url,
  },
  {
    title: "Micro Interaction Exploration | Motion UI",
    category: "Motion & Experiments",
    href: "https://www.behance.net/gallery/247353549/Micro-Interaction-Exploration-Motion-UI",
    cover: microInteractionCover.url,
  },
  {
    title: "Amora - Postpartum App Design",
    category: "UI/UX Design",
    href: "https://www.behance.net/gallery/245838543/Amora-Postpartum-App-Design",
    cover: amoraCover.url,
  },
  {
    title: "Revia — Vinyl Store Landing Page UI/UX Design",
    category: "UI/UX Design",
    href: "https://www.behance.net/gallery/247075947/Revia-Vinyl-Store-Landing-Page-UIUX-Design",
    cover: reviaCover.url,
  },
  {
    title: "BharatPe Merchant App Redesign | UX Case Study",
    category: "UI/UX Design",
    href: "https://www.behance.net/gallery/245664169/BharatPe-Merchant-App-Redesign-UX-Case-Study",
    cover: bharatPeCover.url,
  },
  {
    title: "Bhakti Cure – Community Healthcare Website Case Study",
    category: "UI/UX Design",
    href: "https://www.behance.net/gallery/241592123/Bhakti-Cure-Community-Healthcare-Website-Case-Study",
    cover: bhaktiCureCover.url,
  },
  {
    title: "El Nido Edu Play",
    category: "UI/UX Design",
    href: "https://www.behance.net/gallery/241277711/El-Nido-Edu-Play",
    cover: elNidoCover.url,
  },
  {
    title: "RāgaNova | Music Website UI/UX",
    category: "UI/UX Design",
    href: "https://www.behance.net/gallery/241927547/RagaNova-Music-Website-UIUX",
    cover: ragaNovaCover.url,
  },
  {
    title: "E-Sports Poster Design",
    category: "Graphic Design",
    href: "https://www.behance.net/gallery/240478575/E-Sports-Poster-Design",
    cover: esportsCover.url,
  },
  {
    title: "Men's accessories",
    category: "UI/UX Design",
    href: "https://www.behance.net/gallery/229893599/Mens-accessories",
    cover: mensAccessoriesCover.url,
  },
];