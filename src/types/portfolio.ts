export type ProjectCategory =
  | "distributed-fintech"
  | "media-realtime"
  | "systems-caching";

export type ProjectFilterId = "all" | ProjectCategory;

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface MetricHighlight {
  value: string;
  label: string;
}

export interface ArchitectureHighlight {
  title: string;
  description: string;
  tag: string;
}

export interface ExperienceBullet {
  text: string;
  metrics?: string[];
}

export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: ExperienceBullet[];
}

export interface PipelineStep {
  step: string;
  detail: string;
}

export interface ReliabilityPattern {
  name: string;
  description: string;
}

export interface TradeOff {
  choice: string;
  rationale: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  filterLabels: ProjectFilterId[];
  summary: string;
  challenge: string;
  solution: string;
  stack: string[];
  githubUrl: string;
  pipeline: PipelineStep[];
  reliability: ReliabilityPattern[];
  tradeOffs: TradeOff[];
  screenshots?: ProjectScreenshot[];
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export type AiCapabilityId =
  | "context-engineering"
  | "rag-search"
  | "agents-mcp";

export interface AiCapabilityTopic {
  title: string;
  description: string;
  tags: string[];
}

export interface AiCapabilityPillar {
  id: AiCapabilityId;
  pillLabel: string;
  title: string;
  summary: string;
  topics: AiCapabilityTopic[];
}

export interface AppliedAiSection {
  title: string;
  description: string;
  pillars: AiCapabilityPillar[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
  highlight: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  github: string;
  linkedin: string;
}

export interface PortfolioData {
  name: string;
  brand: string;
  statusPill: string;
  headline: string;
  subheadline: string;
  metrics: MetricHighlight[];
  contact: ContactInfo;
  architectureHighlights: ArchitectureHighlight[];
  experience: ExperienceEntry[];
  projects: Project[];
  appliedAi: AppliedAiSection;
  skillGroups: SkillGroup[];
  education: Education;
  about: string;
}