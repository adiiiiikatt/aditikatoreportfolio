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
  "All Projects",
  "UI/UX Design",
  "Graphic Design",
  "Branding & Visual Identity",
  "Motion & Experiments",
] as const;

export type ProjectFilter = (typeof categoryFilters)[number];
export type ProjectCategory = Exclude<ProjectFilter, "All Projects">;
export type ProjectAspectRatio = "wide" | "editorial" | "balanced" | "compact";

export type PortfolioProject = {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  categories: readonly ProjectCategory[];
  cover: string;
  href: string;
  featured: boolean;
  aspectRatio: ProjectAspectRatio;
};

export type PersonalPhoto = {
  id: string;
  src: string;
  alt: string;
  objectPosition: string;
};

export type SkillGroup = {
  index: string;
  title: string;
  items: readonly string[];
};

export const siteIdentity = {
  name: "Aditi Katore",
  monogram: "AK",
  professionalTitle: "Visual Communication Designer",
  location: "Pune, India",
  heroDescription:
    "I create thoughtful digital experiences and expressive visual designs that connect ideas with people.",
  specialisations: ["UI/UX Design", "Graphic Design", "Visual Storytelling"] as const,
  email: "aditikatore4@gmail.com",
  behanceUrl: "https://www.behance.net/aditikatore26",
  linkedinUrl: "https://www.linkedin.com/in/aditi-katore-2ab6aa353/",
} as const;

export const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const personalPhotos: readonly PersonalPhoto[] = [
  {
    id: "palm-portrait",
    src: "/images/aditi/aditi-palm-portrait.jpg",
    alt: "Aditi Katore smiling outdoors among palm trees",
    objectPosition: "50% 25%",
  },
  {
    id: "cafe-reading",
    src: "/images/aditi/aditi-cafe-reading.jpg",
    alt: "Aditi Katore reading a book in a warm cafe",
    objectPosition: "50% 35%",
  },
  {
    id: "sunset-profile",
    src: "/images/aditi/aditi-sunset-profile.jpg",
    alt: "Aditi Katore in side profile by the water at sunset",
    objectPosition: "50% 35%",
  },
  {
    id: "lakeside-portrait",
    src: "/images/aditi/aditi-lakeside-portrait.jpg",
    alt: "Aditi Katore standing by a lake with hills in the background",
    objectPosition: "50% 28%",
  },
  {
    id: "cafe-camera",
    src: "/images/aditi/aditi-cafe-camera.jpg",
    alt: "Aditi Katore taking a candid mirror photograph with a camera",
    objectPosition: "50% 30%",
  },
];

export const aboutContent = {
  heading: "A little about me.",
  paragraphs: [
    "I'm Aditi, a Visual Communication Designer with a passion for creating meaningful digital experiences and expressive visual identities.",
    "My work combines UI/UX design, graphic design and visual storytelling. I enjoy understanding people, exploring ideas and transforming them into thoughtful visual solutions.",
    "I believe good design is not just about how something looks, but also how naturally it works and connects with people.",
  ] as const,
} as const;

export const skillGroups: readonly SkillGroup[] = [
  {
    index: "01",
    title: "UI/UX Design",
    items: [
      "User Research",
      "Wireframing",
      "Prototyping",
      "Information Architecture",
      "Interaction Design",
      "UX Writing",
      "Usability Testing",
      "UI Design",
    ],
  },
  {
    index: "02",
    title: "Graphic & Visual Design",
    items: [
      "Visual Communication",
      "Typography",
      "Layout Design",
      "Branding",
      "Poster Design",
      "Visual Storytelling",
    ],
  },
  {
    index: "03",
    title: "Tools",
    items: [
      "Figma",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe InDesign",
      "Canva",
      "Midjourney",
      "ChatGPT",
      "Gemini",
      "Miro",
    ],
  },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "k12-hunar",
    title: "K12 Hunar – Connecting Students With Opportunities",
    description:
      "UI/UX case study for an education ecosystem connecting students with opportunities.",
    category: "UI/UX Design",
    categories: ["UI/UX Design"],
    href: "https://www.behance.net/gallery/256477961/K12-Hunar-Connecting-Students-With-Opportunities",
    cover: k12HunarCover.url,
    featured: true,
    aspectRatio: "wide",
  },
  {
    id: "smart-canteen-app",
    title: "Smart Canteen App – UX Case Study",
    description: "UX case study for a mobile canteen ordering experience.",
    category: "UI/UX Design",
    categories: ["UI/UX Design"],
    href: "https://www.behance.net/gallery/253327863/Smart-Canteen-App-UX-Case-Study",
    cover: smartCanteenCover.url,
    featured: false,
    aspectRatio: "editorial",
  },
  {
    id: "sahaara",
    title: "Sahaara – Designing a Calm Digital Companion",
    description:
      "A calm digital companion mobile app designed with Figma, Illustrator, After Effects, and Miro.",
    category: "UI/UX Design",
    categories: ["UI/UX Design"],
    href: "https://www.behance.net/gallery/247577075/Sahaara-Designing-a-Calm-Digital-Companion",
    cover: sahaaraCover.url,
    featured: true,
    aspectRatio: "balanced",
  },
  {
    id: "amora",
    title: "Amora – Postpartum App Design",
    description: "Mobile postpartum care app design focused on accessible support.",
    category: "UI/UX Design",
    categories: ["UI/UX Design"],
    href: "https://www.behance.net/gallery/245838543/Amora-Postpartum-App-Design",
    cover: amoraCover.url,
    featured: false,
    aspectRatio: "editorial",
  },
  {
    id: "revia",
    title: "Revia – Vinyl Store Landing Page UI/UX Design",
    description: "Landing page UI/UX design for a curated vinyl record store.",
    category: "UI/UX Design",
    categories: ["UI/UX Design"],
    href: "https://www.behance.net/gallery/247075947/Revia-Vinyl-Store-Landing-Page-UIUX-Design",
    cover: reviaCover.url,
    featured: false,
    aspectRatio: "wide",
  },
  {
    id: "bharatpe-merchant-redesign",
    title: "BharatPe Merchant App Redesign – UX Case Study",
    description: "UX case study redesigning the BharatPe merchant payments and transactions flow.",
    category: "UI/UX Design",
    categories: ["UI/UX Design"],
    href: "https://www.behance.net/gallery/245664169/BharatPe-Merchant-App-Redesign-UX-Case-Study",
    cover: bharatPeCover.url,
    featured: false,
    aspectRatio: "compact",
  },
  {
    id: "bhakti-cure",
    title: "Bhakti Cure – Community Healthcare Website",
    description: "Community healthcare website case study for bhakticure.com.",
    category: "UI/UX Design",
    categories: ["UI/UX Design"],
    href: "https://www.behance.net/gallery/241592123/Bhakti-Cure-Community-Healthcare-Website-Case-Study",
    cover: bhaktiCureCover.url,
    featured: false,
    aspectRatio: "editorial",
  },
  {
    id: "el-nido",
    title: "El Nido – Edu Play",
    description: "Designing a play-based learning experience.",
    category: "UI/UX Design",
    categories: ["UI/UX Design"],
    href: "https://www.behance.net/gallery/241277711/El-Nido-Edu-Play",
    cover: elNidoCover.url,
    featured: false,
    aspectRatio: "compact",
  },
  {
    id: "raganova",
    title: "RāgaNova – Music Website UI/UX",
    description: "Music website UI/UX where Indian classical ragas meet Western harmony.",
    category: "UI/UX Design",
    categories: ["UI/UX Design"],
    href: "https://www.behance.net/gallery/241927547/RagaNova-Music-Website-UIUX",
    cover: ragaNovaCover.url,
    featured: true,
    aspectRatio: "wide",
  },
  {
    id: "micro-interaction",
    title: "Micro Interaction Exploration – Motion UI",
    description: "Motion UI and interactive vinyl player card micro-interaction explorations.",
    category: "Motion & Experiments",
    categories: ["Motion & Experiments", "UI/UX Design"],
    href: "https://www.behance.net/gallery/247353549/Micro-Interaction-Exploration-Motion-UI",
    cover: microInteractionCover.url,
    featured: true,
    aspectRatio: "balanced",
  },
  {
    id: "esports-poster",
    title: "E-Sports Poster Design",
    description: "Promotional event poster design for an E-Sport tournament.",
    category: "Graphic Design",
    categories: ["Graphic Design"],
    href: "https://www.behance.net/gallery/240478575/E-Sports-Poster-Design",
    cover: esportsCover.url,
    featured: true,
    aspectRatio: "editorial",
  },
  {
    id: "mens-accessories",
    title: "Men's Accessories",
    description:
      "Visual showcase and product hero layout featuring MATOA Way Kambas inspired ring design.",
    category: "Graphic Design",
    categories: ["Graphic Design", "UI/UX Design"],
    href: "https://www.behance.net/gallery/229893599/Mens-accessories",
    cover: mensAccessoriesCover.url,
    featured: false,
    aspectRatio: "compact",
  },
];

export function projectMatchesFilter(
  project: PortfolioProject,
  filter: ProjectFilter,
): boolean {
  if (filter === "All Projects") {
    return true;
  }
  return project.categories.includes(filter);
}
