import {
  MOCK_SOLUTIONS,
  MOCK_CASE_STUDIES,
  MOCK_BLOG_POSTS,
  MOCK_TEAM_MEMBERS,
  MOCK_HOMEPAGE,
  MOCK_CONTACT_METHODS,
  MOCK_AI_CHAT_CONFIG,
} from "./mockDb";
import type { ContactMethod, AIChatConfig } from "@/src/types/strapi";

import {
  SolutionFeature,
  SolutionUseCase,
  Solution,
  CaseStudyMetric,
  CaseStudy,
  BlogPost,
  TeamMember,
  HomepageContent,
} from "./types";

export type {
  SolutionFeature,
  SolutionUseCase,
  Solution,
  CaseStudyMetric,
  CaseStudy,
  BlogPost,
  TeamMember,
  HomepageContent,
};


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

// HomepageContent is now imported from ./types and re-exported above.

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

import { DENTAL_BLEACHING_PAGE_FALLBACK } from "@/src/lib/constants/services-fallbacks";

export async function getDentalBleachingPage() {
  return DENTAL_BLEACHING_PAGE_FALLBACK;
}

export async function getContactMethods(locale: string = "vi"): Promise<ContactMethod[]> {
  return MOCK_CONTACT_METHODS[locale] || MOCK_CONTACT_METHODS["vi"];
}

export async function getAIChatConfig(locale: string = "vi"): Promise<AIChatConfig | null> {
  return MOCK_AI_CHAT_CONFIG[locale] || MOCK_AI_CHAT_CONFIG["vi"];
}
