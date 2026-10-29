/**
 * @fileoverview Unified API and model type definitions for OMNISYNC AI platform.
 * Centralized to prevent circular dependencies between mock database files and API query modules.
 */

export interface SolutionFeature {
  id: number;
  icon?: string;
  title: string;
  body?: string;
}

export interface SolutionUseCase {
  id: number;
  industry: string;
  problem: string;
  outcome: string;
}

export interface Solution {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  track: "ready-made" | "custom";
  tagline: string;
  description: string;
  demo_video_url?: string;
  features: SolutionFeature[];
  use_cases: SolutionUseCase[];
}

export interface CaseStudyMetric {
  id: number;
  metric: string;
  value: string;
  unit?: string;
}

export interface CaseStudy {
  id: number;
  documentId: string;
  client_name: string;
  industry: string;
  challenge: string;
  approach: string;
  results: CaseStudyMetric[];
  solution_used?: Solution;
  coverImage?: string;
  descriptionImages?: string[];
}

export interface BlogPost {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  author: string;
  category:
    | "computer-vision"
    | "nlp-llm"
    | "workflow"
    | "governance"
    | "industry-insight";
  body: string;
  coverImage?: string;
  seo_description?: string;
  publishedAt: string;
}

export interface TeamMember {
  id: number;
  documentId: string;
  name: string;
  role: string;
  bio: string;
  linkedin_url?: string;
  order: number;
}

export interface HomepageContent {
  id?: number;
  documentId?: string;
  hero_tagline: string;
  hero_title: string;
  hero_subtitle: string;
  hero_cta_primary: string;
  hero_cta_secondary: string;
  philosophy_badge: string;
  philosophy_title: string;
  philosophy_description: string;
  solutions_badge: string;
  solutions_title: string;
  solutions_subtitle: string;
  cta_title: string;
  cta_subtitle: string;
  cta_button_text: string;
}
