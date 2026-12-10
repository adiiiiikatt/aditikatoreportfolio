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
  description: string;
  href: string;
  cover: string;
};

// TODO: Add Aditi's email address here when confirmed. Keep null until provided so no broken mailto link renders.
export const contactEmail: string | null = null;

export const socialLinks = {
  behance: "https://www.behance.net/aditikatore26",
  linkedin:
    "https://www.linkedin.com/profile-thirdparty-redirect/AgGvCWrVjdqNqwAAAaEV3SYF9GYzRYL7SIKoM83WtZy-BIXYRXqrMErOSAJ_lGboB_-edcaSN4mGJNet81KJ51nveQH_cB9_HiUOMjYCAK8F69ByQgSJlmxJ64MmSfaa",
} as const;

export const designerProfile = {
  name: "Aditi Katore",
  initials: "AK",
  role: "Visual Communication Designer",
  location: "Pune, India",
  availability: "Available for freelance",
  valueStatement:
    "I create thoughtful digital experiences and expressive visual designs that connect ideas with people.",
  aboutBio:
    "Hi, I’m Aditi, a designer who loves turning ideas into visually calm and meaningful experiences. I work at the intersection of design, empathy, and problem-solving, crafting interfaces and brand systems that feel intuitive, purposeful, and human-centered.",
  heroFocusAreas: ["UI/UX Design", "Graphic Design", "Visual Storytelling"],
  designFocus: ["UI/UX", "Graphic Design", "Visual Storytelling", "Motion UI"],
  tools: ["Figma", "Adobe Photoshop"],
} as const;

// TODO: confirm with Aditi
export const portfolioProjects: PortfolioProject[] = [
  {
    title: "K12 Hunar - Connecting Students With Opportunities",
    category: "UI/UX Design",
    description:
      "Digital platform UI/UX concept connecting K–12 students with learning and growth opportunities.",
    href: "https://www.behance.net/gallery/256477961/K12-Hunar-Connecting-Students-With-Opportunities",
    cover: k12HunarCover.url,
  },
  {
    title: "Smart Canteen App – UX Case Study",
    category: "UI/UX Design",
    description: "Mobile app UX case study for browsing menus and ordering in a school canteen.",
    href: "https://www.behance.net/gallery/253327863/Smart-Canteen-App-UX-Case-Study",
    cover: smartCanteenCover.url,
  },
  {
    title: "Sahaara Designing a Calm Digital Companion",
    category: "UI/UX Design",
    description: "Interface and experience design for a calm, supportive digital companion.",
    href: "https://www.behance.net/gallery/247577075/Sahaara-Designing-a-Calm-Digital-Companion",
    cover: sahaaraCover.url,
  },
  {
    title: "Micro Interaction Exploration | Motion UI",
    category: "Motion & Experiments",
    description: "Motion UI study exploring micro-interactions and responsive interface feedback.",
    href: "https://www.behance.net/gallery/247353549/Micro-Interaction-Exploration-Motion-UI",
    cover: microInteractionCover.url,
  },
  {
    title: "Amora - Postpartum App Design",
    category: "UI/UX Design",
    description: "Mobile app UI/UX design centered on postpartum support and daily care.",
    href: "https://www.behance.net/gallery/245838543/Amora-Postpartum-App-Design",
    cover: amoraCover.url,
  },
  {
    title: "Revia — Vinyl Store Landing Page UI/UX Design",
    category: "UI/UX Design",
    description: "E-commerce landing page UI/UX concept for a curated vinyl record store.",
    href: "https://www.behance.net/gallery/247075947/Revia-Vinyl-Store-Landing-Page-UIUX-Design",
    cover: reviaCover.url,
  },
  {
    title: "BharatPe Merchant App Redesign | UX Case Study",
    category: "UI/UX Design",
    description: "UX case study exploring an interface redesign for a merchant payments app.",
    href: "https://www.behance.net/gallery/245664169/BharatPe-Merchant-App-Redesign-UX-Case-Study",
    cover: bharatPeCover.url,
  },
  {
    title: "Bhakti Cure – Community Healthcare Website Case Study",
    category: "UI/UX Design",
    description: "Website UX case study designed for a community healthcare platform.",
    href: "https://www.behance.net/gallery/241592123/Bhakti-Cure-Community-Healthcare-Website-Case-Study",
    cover: bhaktiCureCover.url,
  },
  {
    title: "El Nido Edu Play",
    category: "UI/UX Design",
    description: "UI/UX design for an educational play and interactive learning experience.",
    href: "https://www.behance.net/gallery/241277711/El-Nido-Edu-Play",
    cover: elNidoCover.url,
  },
  {
    title: "RāgaNova | Music Website UI/UX",
    category: "UI/UX Design",
    description: "Web UI/UX design for a music discovery and streaming experience.",
    href: "https://www.behance.net/gallery/241927547/RagaNova-Music-Website-UIUX",
    cover: ragaNovaCover.url,
  },
  {
    title: "E-Sports Poster Design",
    category: "Graphic Design",
    description: "Visual poster design created for an e-sports event.",
    href: "https://www.behance.net/gallery/240478575/E-Sports-Poster-Design",
    cover: esportsCover.url,
  },
  {
    title: "Men's accessories",
    category: "UI/UX Design",
    description: "Storefront and product browsing UI/UX design for a men's accessories catalog.",
    href: "https://www.behance.net/gallery/229893599/Mens-accessories",
    cover: mensAccessoriesCover.url,
  },
];