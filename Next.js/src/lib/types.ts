export type WpPost = {
  id: string;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  modified: string;
  categories?: { nodes: { name: string; slug: string }[] };
  seo: {
    title: string;
    metaDesc: string;
    canonical?: string;
    opengraphImage?: { sourceUrl: string };
    opengraphType?: string;
    opengraphModifiedTime?: string;
  };
};

export type Rate = {
  rate: number;
  date: string;
};

export type TrustpilotReview = {
  id: string;
  stars: number;
  title: string;
  text: string;
  createdAt: string;
  consumer: {
    name: string;
  };
};

export type ArticlePageProps = {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
};
