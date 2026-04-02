"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, ArrowLeft, Share2, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { notFound } from "next/navigation";
import Image from "next/image";
import { JSX } from "react/jsx-dev-runtime";
import { blogData } from "@/components/blogs/blog";
import { useState } from "react";

export type ContentBlock = {
  type: "paragraph" | "heading" | "code" | "list";
  content: string;
  language?: string;
  level?: number;
  items?: string[];
};

// Code Block Component with Copy Button
function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="relative group my-6">
      <div className="absolute right-2 top-2 z-10">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="h-8 px-2 bg-secondary/80 hover:bg-secondary opacity-0 group-hover:opacity-100 transition-opacity"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 mr-1" />
              <span className="text-xs">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 mr-1" />
              <span className="text-xs">Copy</span>
            </>
          )}
        </Button>
      </div>
      <pre className="bg-secondary/50 border border-border rounded-lg p-4 overflow-x-auto">
        <code className={`language-${language} text-sm text-foreground/90`}>
          {code}
        </code>
      </pre>
    </div>
  );
}

export default async function BlogView({
  params,
}: {
  params: Promise<{ blogId: string }>;
}) {
  const baseUrl = "https://atul.life";
  const router = useRouter();
  const { blogId } = await params;
  const blog = blogData[blogId];

  if (!blog) {
    notFound();
  }

  // Blog article structured data for SEO
  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    datePublished: blog.date,
    dateModified: blog.date,
    author: {
      "@type": "Person",
      name: blog.author,
      url: "https://atul.life",
    },
    publisher: {
      "@type": "Person",
      name: blog.author,
    },
    description:
      blog.content.find((b) => b.type === "paragraph")?.content || blog.title,
    keywords: blog.tags.join(", "),
    url: `${baseUrl}/blog/${blogId}`,
    image: [blog.image ? `${baseUrl}${blog.image}` : `${baseUrl}/ceo.jpg`],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/blog/${blogId}`,
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-secondary/30 py-12"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Button
            variant="ghost"
            onClick={() => router.push("/#blog")}
            className="mb-6 -ml-2 hover:bg-accent"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Button>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-6"
          >
            {blog.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <time dateTime={blog.date}>
                {new Date(blog.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{blog.readTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <span>By {blog.author}</span>
            </div>
          </motion.div>

          {blog.image && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 overflow-hidden rounded-2xl border border-border bg-secondary/40"
            >
              <Image
                src={blog.image}
                alt={blog.title}
                width={1600}
                height={900}
                priority
                className="h-auto w-full object-cover"
              />
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Content */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
        {/* Video Section */}
        {blog.videoUrl && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-12"
          >
            <div className="relative aspect-video rounded-lg overflow-hidden bg-secondary/30 shadow-xl">
              <iframe
                src={blog.videoUrl}
                title={blog.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </motion.div>
        )}

        {/* Article Content */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="prose prose-lg prose-neutral dark:prose-invert max-w-none"
        >
          {blog.content.map((block, index) => {
            // Render heading
            if (block.type === "heading") {
              const HeadingTag =
                `h${block.level}` as keyof JSX.IntrinsicElements;
              const headingClasses =
                block.level === 1
                  ? "text-3xl font-bold text-foreground mt-12 mb-6 pb-3 border-b border-border"
                  : "text-2xl font-semibold text-foreground mt-8 mb-4";

              return (
                <HeadingTag key={index} className={headingClasses}>
                  {block.content}
                </HeadingTag>
              );
            }

            // Render code block
            if (block.type === "code") {
              return (
                <CodeBlock
                  key={index}
                  code={block.content}
                  language={block.language}
                />
              );
            }

            // Render list
            if (block.type === "list" && block.items) {
              return (
                <ul key={index} className="space-y-2 my-4 ml-6">
                  {block.items.map((item, i) => (
                    <li
                      key={i}
                      className="text-foreground/80 leading-relaxed list-disc"
                    >
                      {item.split("**").map((part, j) =>
                        j % 2 === 0 ? (
                          part
                        ) : (
                          <strong
                            key={j}
                            className="font-semibold text-foreground"
                          >
                            {part}
                          </strong>
                        ),
                      )}
                    </li>
                  ))}
                </ul>
              );
            }

            // Render paragraph
            return (
              <p
                key={index}
                className="text-foreground/80 leading-relaxed mb-6"
              >
                {block.content.split("**").map((part, i) =>
                  i % 2 === 0 ? (
                    part
                  ) : (
                    <strong key={i} className="font-semibold text-foreground">
                      {part}
                    </strong>
                  ),
                )}
              </p>
            );
          })}
        </motion.article>

        {/* Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 pt-8 border-t border-border"
        >
          <div className="flex flex-wrap gap-2">
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-secondary/50 border border-border rounded-full text-sm font-medium text-foreground hover:bg-accent transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Share Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 p-6 bg-secondary/30 rounded-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">
                Enjoyed this article?
              </h3>
              <p className="text-sm text-muted-foreground">
                Share it with your network!
              </p>
            </div>
            <Button variant="outline" className="gap-2">
              <Share2 className="h-4 w-4" />
              Share
            </Button>
          </div>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 flex justify-center"
        >
          <Button
            variant="default"
            onClick={() => router.push("/#blog")}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Articles
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
