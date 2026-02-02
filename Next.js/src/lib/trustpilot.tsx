import { unstable_cache } from "next/cache";
import { TrustpilotReview } from "./types";

const TRUSTPILOT_API_URL = "https://api.trustpilot.com/reviews";

export const fetchTrustpilotReviews = unstable_cache(
  async (limit = 5): Promise<TrustpilotReview[]> => {
    try {
      let allReviews: TrustpilotReview[] = [];
      let page = 1;
      let hasMore = true;

      while (hasMore && allReviews.length < limit) {
        const url = `${TRUSTPILOT_API_URL}?page=${page}`;

        const res = await fetch(url.toString(), {
          headers: {
            apikey: process.env.TRUSTPILOT_API_KEY!,
          },
          next: { revalidate: 86400 }, // Revalidation quotidienne
        });

        if (!res.ok) throw new Error("Failed to fetch Trustpilot reviews");

        const data = await res.json();
        allReviews = [...allReviews, ...data.reviews];
        hasMore = data.hasNextPage;
        page++;
      }

      return allReviews.slice(0, limit);
    } catch (error) {
      console.error("Trustpilot API error:", error);
      const fallback = await import("@/data/fallback-reviews.json");
      return fallback.default as TrustpilotReview[];
    }
  },
  ["trustpilot-reviews"],
  {
    revalidate: 3600,
    tags: ["reviews"],
  },
);
