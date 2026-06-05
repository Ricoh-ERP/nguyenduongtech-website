import { apiClient } from "./client";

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
}

export interface BlogPost {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  author: string;
  category: "computer-vision" | "nlp-llm" | "workflow" | "governance" | "industry-insight";
  body: string;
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

/**
 * Fetch all solutions
 */
export async function getSolutions(locale: string = "vi"): Promise<Solution[]> {
  try {
    const response = await apiClient<{ data: any[] }>("/api/solutions", {
      params: {
        locale,
        populate: "features,use_cases",
      },
      tags: ["solutions"],
    });
    return response.data || [];
  } catch (err) {
    console.error("Error fetching solutions:", err);
    return [];
  }
}

/**
 * Fetch a solution by slug
 */
export async function getSolutionBySlug(
  slug: string,
  locale: string = "vi"
): Promise<Solution | null> {
  try {
    const response = await apiClient<{ data: any[] }>("/api/solutions", {
      params: {
        locale,
        "filters[slug][$eq]": slug,
        populate: "features,use_cases",
      },
      tags: [`solution-${slug}`],
    });
    return response.data?.[0] || null;
  } catch (err) {
    console.error(`Error fetching solution ${slug}:`, err);
    return null;
  }
}

/**
 * Fetch all case studies
 */
export async function getCaseStudies(locale: string = "vi"): Promise<CaseStudy[]> {
  try {
    const response = await apiClient<{ data: any[] }>("/api/case-studies", {
      params: {
        locale,
        populate: "results,solution_used",
      },
      tags: ["case-studies"],
    });
    return response.data || [];
  } catch (err) {
    console.error("Error fetching case studies:", err);
    return [];
  }
}

/**
 * Fetch all blog posts
 */
export async function getBlogPosts(locale: string = "vi"): Promise<BlogPost[]> {
  try {
    const response = await apiClient<{ data: any[] }>("/api/blog-posts", {
      params: {
        locale,
        populate: "cover_image",
      },
      tags: ["blog-posts"],
    });
    return response.data || [];
  } catch (err) {
    console.error("Error fetching blog posts:", err);
    return [];
  }
}

/**
 * Fetch blog post by slug
 */
export async function getBlogPostBySlug(
  slug: string,
  locale: string = "vi"
): Promise<BlogPost | null> {
  try {
    const response = await apiClient<{ data: any[] }>("/api/blog-posts", {
      params: {
        locale,
        "filters[slug][$eq]": slug,
        populate: "cover_image",
      },
      tags: [`blog-post-${slug}`],
    });
    return response.data?.[0] || null;
  } catch (err) {
    console.error(`Error fetching blog post ${slug}:`, err);
    return null;
  }
}

/**
 * Fetch all team members
 */
export async function getTeamMembers(locale: string = "vi"): Promise<TeamMember[]> {
  try {
    const response = await apiClient<{ data: any[] }>("/api/team-members", {
      params: {
        locale,
        sort: "order:asc",
      },
      tags: ["team-members"],
    });
    return response.data || [];
  } catch (err) {
    console.error("Error fetching team members:", err);
    return [];
  }
}
