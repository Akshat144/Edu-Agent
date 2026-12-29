export type PageId = "home" | "research" | "technical" | "hr" | "resume";

export interface QuestionExample {
  input: string;
  output: string;
}

export interface TestCase {
  input: string;
  expected: string;
}

export interface TechQuestion {
  title: string;
  description: string;
  examples: QuestionExample[];
  constraints: string[];
  test_cases: TestCase[];
}

export interface CodeEvaluation {
  verdict: "Pass" | "Partial" | "Fail";
  score: number;
  test_results: Array<{
    input: string;
    expected: string;
    verdict: "Pass" | "Fail";
  }>;
  feedback: string;
  time_complexity: string;
  space_complexity: string;
}

export interface TechConfig {
  role: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Mixed";
  language: string;
  numQuestions: number;
}

export interface HrMessage {
  role: "interviewer" | "candidate";
  text: string;
}

export interface HrConfig {
  name: string;
  role: string;
  experience: string;
  maxTurns: number;
}

export interface ResumeEducation {
  institution: string;
  degree: string;
  dates: string;
  details: string;
}

export interface ResumeSkillGroup {
  category: string;
  items: string;
}

export interface ResumeExperience {
  role: string;
  company: string;
  dates: string;
  bullets: string[];
  technologies: string;
}

export interface ResumeProject {
  title: string;
  dates: string;
  githubUrl: string;
  liveUrl: string;
  bullets: string[];
  technologies: string;
}

export interface ResumeCertification {
  text: string;
}

export interface ResumeData {
  name: string;
  subtitle: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  portfolio: string;
  summary: string;
  education: ResumeEducation[];
  skills: ResumeSkillGroup[];
  experience: ResumeExperience[];
  projects: ResumeProject[];
  achievements: string[];
  certifications: ResumeCertification[];
  certificationsVerifyUrl: string;
}

