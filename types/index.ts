import { ReactNode } from "react";

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  fullDescription?: ReactNode;
  bgColor?: string;
}

export interface ExperienceGroup {
  title: string;
  bullets: string[];
}

export interface Experience {
  id: string;
  company: string;
  logoUrl?: string;
  position: string;
  period: string;
  summary: string;
  groups: ExperienceGroup[];
  tags: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export interface Book {
  title: string;
  author: string;
  coverUrl?: string;
}
