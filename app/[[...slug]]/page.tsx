import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WebflowPage } from "@/components/WebflowPage";
import { getPage, pages, slugFromParams } from "@/lib/webflow";

type PageProps = {
  params: Promise<{ slug?: string[] }>;
};

export function generateStaticParams() {
  return pages.map((page) => ({
    slug: page.slug ? page.slug.split("/") : undefined,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slugFromParams(slug));
  if (!page) return {};

  return {
    title: page.title,
    description: page.description,
    openGraph: {
      title: page.title,
      description: page.description,
      images: page.ogImage ? [{ url: page.ogImage }] : undefined,
      type: "website",
      locale: "de_DE",
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: page.ogImage ? [page.ogImage] : undefined,
    },
    alternates: {
      canonical: page.slug ? `/${page.slug}` : "/",
    },
  };
}

export default async function CatchAllPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getPage(slugFromParams(slug));
  if (!page) notFound();

  return <WebflowPage page={page} />;
}
