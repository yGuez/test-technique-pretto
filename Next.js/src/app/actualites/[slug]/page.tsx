import { notFound } from "next/navigation";
import RateElement from "@/components/RateElement";
import { fetchWpPost, fetchWpPosts } from "@/lib/wordpress";
import { fetchRates } from "@/lib/rates";
import { fetchTrustpilotReviews } from "@/lib/trustpilot";
import ArticleSEO from "@/components/ArticleSEO";

export async function generateStaticParams() {
  const posts = await fetchWpPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function ArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const [post, rates, reviews] = await Promise.all([
    fetchWpPost(params.slug),
    fetchRates(),
    fetchTrustpilotReviews(5),
  ]);

  if (!post) {
    return notFound();
  }

  return (
    <article>
      <ArticleSEO post={post} rates={rates} reviews={reviews} />

      <header>
        <h1>{post.title.rendered}</h1>
        <div>
          Publié le {new Date(post.date).toLocaleDateString("fr-FR")} • Mis à
          jour le {new Date(post.modified).toLocaleDateString("fr-FR")}
        </div>
        <div>
          {post.categories?.nodes.map((category) => (
            <span
              key={category.slug}
              className="bg-gray-200 px-3 py-1 rounded-full text-sm"
            >
              {category.name}
            </span>
          ))}
        </div>
      </header>

      <div dangerouslySetInnerHTML={{ __html: post.content.rendered }} />
      <section>
        <h2>Rates</h2>
        <div>
          {rates.map((rate, index) => (
            <RateElement key={index} rate={rate.rate} date={rate.date} />
          ))}
        </div>
      </section>

      <section>
        <h2>Avis clients</h2>
        <div>
          {reviews.map((review) => (
            <div key={review.id}>
              <div>
                <div>
                  {"★".repeat(review.stars)}
                  {"☆".repeat(5 - review.stars)}
                </div>
                <span>{review.consumer.name}</span>
              </div>
              <h3>{review.title}</h3>
              <p>{review.text}</p>
              <div>
                {new Date(review.createdAt).toLocaleDateString("fr-FR")}
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
