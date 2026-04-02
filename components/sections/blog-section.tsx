"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";

const blogPosts = [
  {
    title: "Why AI Cannot Replace Humans",
    excerpt:
      "AI can ship code at incredible speed, but accountability, judgment, and ownership still belong to people. From long debugging marathons to incidents often linked to vibe-coded products, this article explains why human engineers remain non-negotiable in production software.",
    date: "2026-04-02",
    slug: "why-ai-cannot-replace-humans",
    link: "/blog/why-ai-cannot-replace-humans",
  },
  {
    title:
      "Writing a Dockerfile for Next.js — With ORM (Prisma / Drizzle) and Without ORM",
    excerpt:
      "Containerizing a Next.js application with Docker seems straightforward — until you add an ORM like Prisma or Drizzle into the mix. In this guide, I'll walk you through three production-grade Dockerfiles: one for a plain Next.js app without an ORM, one using Prisma ORM, and one using Drizzle ORM.",
    date: "2026-03-02",
    slug: "dockerfile-nextjs-with-and-without-orm",
    link: "/blog/dockerfile-nextjs-with-and-without-orm",
  },
  {
    title:
      "Database Sharding Strategies: A Practical Guide with PostgreSQL and Cloud Spanner",
    excerpt:
      "As your application grows from thousands to millions of users, you'll eventually hit a wall where vertical scaling (adding more CPU, RAM, disk) becomes prohibitively expensive or simply impossible. This is where database sharding comes in—the practice of horizontally partitioning your data across multiple database instances.In this guide, I'll share practical insights from implementing sharding strategies in production systems using PostgreSQL and Google Cloud Spanner, including the pitfalls to avoid and when each approach makes sense.",
    date: "2026-01-05",
    slug: "database-sharding-strategies",
    link: "/blog/database-sharding-strategies",
  },
  {
    title:
      "My GitHub Actions CI/CD Pipeline Template for Multi-Environment Deployments",
    excerpt:
      "After countless iterations, failed deployments, and late-night debugging sessions, I've refined a GitHub Actions CI/CD pipeline that's been running reliably in production for over a year. This template handles everything from code linting to multi-environment deployments across development, staging, and production.",
    date: "2026-01-16",
    slug: "github-actions-cicd-pipeline-template",
    link: "/blog/github-actions-cicd-pipeline-template",
  },
];

export function BlogSection() {
  const router = useRouter();
  return (
    <section id="blog" className="py-24 bg-secondary/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm font-medium text-muted-foreground mb-4 tracking-wide uppercase">
            Blog
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-12">
            Latest articles
          </h3>

          <div className="space-y-6">
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-card hover:bg-accent/50 transition-colors border-border group cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Calendar className="h-4 w-4" />
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </time>
                    </div>
                    <CardTitle className="text-xl font-semibold text-foreground group-hover:text-foreground">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground leading-relaxed">
                      {post.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="ghost"
                      className="p-0 h-auto text-foreground hover:text-muted-foreground"
                      onClick={() =>
                        router.push(
                          post.link ? post.link : `/blog/${post.slug}`,
                        )
                      }
                    >
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
