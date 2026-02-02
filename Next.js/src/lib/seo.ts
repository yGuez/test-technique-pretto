import { WpPost, TrustpilotReview, Rate } from "./types";

export function generateBreadcrumbJsonLd(post: WpPost) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL!;
  const postUrl = `${siteUrl}/actualites/${post.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Actualités",
        item: `${siteUrl}/actualites`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title.rendered,
        item: postUrl,
      },
    ],
  };
}

export function generateArticleJsonLd(
  post: WpPost,
  rates: Rate[],
  reviews: TrustpilotReview[],
) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL!;
  const postUrl = `${siteUrl}/actualites/${post.slug}`;
  const imageUrl =
    post.seo.opengraphImage?.sourceUrl || `${siteUrl}/default-og-image.jpg`;

  // Calculate average rating from Trustpilot reviews
  const avgRating =
    reviews.reduce((sum, review) => sum + review.stars, 0) / reviews.length;

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title.rendered,
    description: post.seo.metaDesc || post.excerpt.rendered,
    image: [imageUrl],
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.modified).toISOString(),
    author: {
      "@type": "Organization",
      name: "Pretto",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Pretto",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
        width: 600,
        height: 60,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: avgRating.toFixed(1),
      reviewCount: reviews.length,
      bestRating: 5,
      worstRating: 1,
    },
    hasPart: rates.slice(0, 3).map((rate) => ({
      "@type": "QuantitativeValue",
      value: rate.rate,
      dateCreated: new Date(rate.date).toISOString(),
    })),
  };
}
