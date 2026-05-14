import BeritaDetailContent from "@/components/card/ArticleDetailCard";
import { getArticleSlug } from "@/app/action";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const { data } = await getArticleSlug(slug);

  return {
    title: data?.title ?? "",
    description: data?.excerpt ?? "",
    authors: data?.author?.username ?? "Admin",
    openGraph: {
      images: [`${data.thumbnail?.url}`],
    },
  };
}

export default async function BeritaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleSlug(slug);

  return <BeritaDetailContent article={article.data} />;
}
