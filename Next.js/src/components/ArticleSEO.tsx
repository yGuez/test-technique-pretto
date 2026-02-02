import { WpPost, TrustpilotReview, Rate } from "@/lib/types";
import { generateArticleJsonLd, generateBreadcrumbJsonLd } from "@/lib/seo";

type ArticleSEOProps = {
  post: WpPost;
  rates: Rate[];
  reviews: TrustpilotReview[];
};

export default function ArticleSEO({ post, rates, reviews }: ArticleSEOProps) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL!;
  const postUrl = `${siteUrl}/actualites/${post.slug}`;
  const imageUrl =
    post.seo.opengraphImage?.sourceUrl || `${siteUrl}/default-og-image.jpg`;

  // Format dates to ISO 8601
  const publishedTime = new Date(post.date).toISOString();
  const modifiedTime = new Date(post.modified).toISOString();

  return (
    <>
      {/* Basic Meta Tags */}
      <title>{post.seo.title || post.title.rendered}</title>
      <meta
        name="description"
        content={post.seo.metaDesc || post.excerpt.rendered}
      />
      <meta name="robots" content="index,follow" />
      <link rel="canonical" href={post.seo.canonical || postUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={post.seo.opengraphType || "article"} />
      <meta property="og:url" content={postUrl} />
      <meta
        property="og:title"
        content={post.seo.title || post.title.rendered}
      />
      <meta
        property="og:description"
        content={post.seo.metaDesc || post.excerpt.rendered}
      />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="article:published_time" content={publishedTime} />
      <meta property="article:modified_time" content={modifiedTime} />
      <meta
        property="article:section"
        content={post.categories?.nodes[0]?.name || "Actualités"}
      />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:title"
        content={post.seo.title || post.title.rendered}
      />
      <meta
        name="twitter:description"
        content={post.seo.metaDesc || post.excerpt.rendered}
      />
      <meta name="twitter:image" content={imageUrl} />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            generateBreadcrumbJsonLd(post),
            generateArticleJsonLd(post, rates, reviews),
          ]),
        }}
      />
    </>
  );
}
