import type { Metadata } from "next";
import { blogData } from "@/components/blogs/blog";

const baseUrl = "https://atul.life";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ blogId: string }>;
}): Promise<Metadata> {
  const { blogId } = await params;
  const blog = blogData[blogId];

  if (!blog) {
    return {
      title: "Blog Post Not Found",
    };
  }

  const firstParagraph = blog.content.find((b) => b.type === "paragraph");
  const description = firstParagraph
    ? firstParagraph.content.slice(0, 160)
    : blog.title;

  return {
    title: blog.title,
    description,
    keywords: blog.tags,
    authors: [{ name: blog.author }],
    alternates: {
      canonical: `${baseUrl}/blog/${blogId}`,
    },
    openGraph: {
      title: blog.title,
      description,
      url: `${baseUrl}/blog/${blogId}`,
      siteName: "Atul Shukla Portfolio",
      type: "article",
      publishedTime: blog.date,
      authors: [blog.author],
      tags: blog.tags,
      images: [
        {
          url: blog.image || "/ceo.jpg",
          width: 320,
          height: 320,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description,
      images: [blog.image || "/ceo.jpg"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
