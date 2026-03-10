export interface TechStack {
  [category: string]: string[];
}

export const techStack: TechStack = {
  Frontend: ["React", "React Native", "Expo", "Next.js", "Tanstack", "React-three/fiber", "Sanity"],
  Backend: ["SpringBoot", "NestJs"],
  Database: ["PostgreSQL", "MongoDB"],
  DevOps: ["Github Actions", "Docker"],
  Tools: ["Jira", "GitHub", "GitLab", "Unity", "Husky"],
};
