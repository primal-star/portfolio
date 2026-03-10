export interface ExperienceItem {
  year: string;
  title: string;
  company: string;
  location?: string;
  description: string;
}

export const experience: ExperienceItem[] = [
  {
    year: "2024 – Present",
    title: "Chief Technical Officer (CTO)",
    company: "Smarttco",
    location: "Abomey-Calavi, Benin",
    description:
      "Leading technology strategy and managing Ndemin product scalability. Ensuring functional and structural integrity of the platform while driving technical innovation.",
  },
  {
    year: "2023 – Present",
    title: "Frontend Developer",
    company: "Ndemin",
    location: "Abomey-Calavi, Benin",
    description:
      "Building and maintaining user interfaces for the Ndemin platform. Crafting intuitive, responsive experiences that serve thousands of users.",
  },
  {
    year: "Sept 2022 – Present",
    title: "Tech Lead",
    company: "Welina",
    location: "Abomey-Calavi, Benin",
    description:
      "Leading cross-platform mobile development with Expo (React Native). Implementing real-time features with WebSockets, optimizing Next.js server components, and maintaining REST APIs with Spring Boot.",
  },
  {
    year: "Feb 2022 – Sept 2022",
    title: "React Developer Intern",
    company: "GFRO Consulting",
    location: "Sousse, Tunisia",
    description:
      "Built cross-platform apps with Expo, integrated 3D models using React-three/fiber, created REST APIs with Spring Boot, and set up CI/CD pipelines for automated deployment.",
  },
];
