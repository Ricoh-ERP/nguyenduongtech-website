import { apiClient } from "./client";
import {
  MOCK_SOLUTIONS,
  MOCK_CASE_STUDIES,
  MOCK_BLOG_POSTS,
  MOCK_TEAM_MEMBERS,
  MOCK_HOMEPAGE,
} from "./mockDb";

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

/**
 * Fetch all solutions
 */
export async function getSolutions(locale: string = "vi"): Promise<Solution[]> {
  /*
  // NOTE: Temporarily disabled Strapi CMS fetch. Un-comment and open this when connecting to CMS database.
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
  */
  // Mockup Database fallback:
  return MOCK_SOLUTIONS[locale] || MOCK_SOLUTIONS["vi"];
}

/**
 * Fetch a solution by slug
 */
export async function getSolutionBySlug(
  slug: string,
  locale: string = "vi",
): Promise<Solution | null> {
  /*
  // NOTE: Temporarily disabled Strapi CMS fetch. Un-comment and open this when connecting to CMS database.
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
  */
  const list = MOCK_SOLUTIONS[locale] || MOCK_SOLUTIONS["vi"];
  return list.find((s) => s.slug === slug) || null;
}

/**
 * Fetch all case studies
 */
export async function getCaseStudies(
  locale: string = "vi",
): Promise<CaseStudy[]> {
  /*
  // NOTE: Temporarily disabled Strapi CMS fetch. Un-comment and open this when connecting to CMS database.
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
  */
  return MOCK_CASE_STUDIES[locale] || MOCK_CASE_STUDIES["vi"];
}

/**
 * Fetch all blog posts
 */
export async function getBlogPosts(locale: string = "vi"): Promise<BlogPost[]> {
  /*
  // NOTE: Temporarily disabled Strapi CMS fetch. Un-comment and open this when connecting to CMS database.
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
  */
  return MOCK_BLOG_POSTS[locale] || MOCK_BLOG_POSTS["vi"];
}

/**
 * Fetch blog post by slug
 */
export async function getBlogPostBySlug(
  slug: string,
  locale: string = "vi",
): Promise<BlogPost | null> {
  /*
  // NOTE: Temporarily disabled Strapi CMS fetch. Un-comment and open this when connecting to CMS database.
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
  */
  const list = MOCK_BLOG_POSTS[locale] || MOCK_BLOG_POSTS["vi"];
  return list.find((b) => b.slug === slug) || null;
}

/**
 * Fetch all team members
 */
export async function getTeamMembers(
  locale: string = "vi",
): Promise<TeamMember[]> {
  /*
  // NOTE: Temporarily disabled Strapi CMS fetch. Un-comment and open this when connecting to CMS database.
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
  */
  return MOCK_TEAM_MEMBERS[locale] || MOCK_TEAM_MEMBERS["vi"];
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

/**
 * Fetch homepage content single type
 */
export async function getHomepage(
  locale: string = "vi",
): Promise<HomepageContent | null> {
  /*
  // NOTE: Temporarily disabled Strapi CMS fetch. Un-comment and open this when connecting to CMS database.
  try {
    const response = await apiClient<{ data: any }>("/api/homepage", {
      params: {
        locale,
      },
      tags: ["homepage"],
    });
    return response.data || null;
  } catch (err) {
    console.error("Error fetching homepage content:", err);
    return null;
  }
  */
  return MOCK_HOMEPAGE[locale] || MOCK_HOMEPAGE["vi"];
}
