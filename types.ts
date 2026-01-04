
export interface Experience {
  role: string;
  company: string;
  duration: string;
  points: string[];
}

export interface Project {
  id: string;
  title: string;
  year: string;
  description: string;
  category: string;
  image: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Certification {
  name: string;
  issuer: string;
}
