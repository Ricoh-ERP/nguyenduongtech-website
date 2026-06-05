# apiClient Fetching Pattern

This pattern defines how to query the Strapi v5 API client from Next.js Server Components.

---

## 📦 Usage Pattern

Always fetch data server-side and validate returned data inside try-catch structures:

```typescript
import { apiClient } from "@/src/lib/api/client";
import { transformSolution } from "@/src/lib/api/transformers";
import type { StrapiResponse, Solution } from "@/src/types/strapi";

/**
 * Fetch a single solution by slug with locale and draft support.
 */
export async function getSolutionBySlug(
  slug: string,
  locale: string,
  isDraftMode: boolean = false
): Promise<Solution | null> {
  try {
    const response = await apiClient<StrapiResponse<Solution[]>>("/api/solutions", {
      params: {
        "filters[slug][$eq]": slug,
        locale,
        populate: "features,use_cases",
      },
      isDraftMode,
      tags: ["solutions", "solution"],
    });

    if (!response.data || response.data.length === 0) {
      return null;
    }

    return transformSolution(response.data[0]);
  } catch (error) {
    console.error("[getSolutionBySlug] Error fetching solution:", {
      slug,
      locale,
      isDraftMode,
      error: error instanceof Error ? error.message : "Unknown error",
    });
    return null;
  }
}
```
