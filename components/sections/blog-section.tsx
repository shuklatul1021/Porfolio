"use client"

import { motion } from "framer-motion"
import { ArrowRight, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const blogPosts = [
  {
    title: "Understanding System Design: A Practical Guide",
    excerpt:
      "A comprehensive introduction to system design principles, covering scalability, reliability, and maintainability patterns.",
    date: "2026-01-05",
    slug: "system-design-guide",
  },
  {
    title: "Building Scalable APIs with Go",
    excerpt:
      "Learn how to design and implement high-performance RESTful APIs using Go and best practices for production environments.",
    date: "2025-12-20",
    slug: "scalable-apis-go",
  },
  {
    title: "The Future of AI in Software Development",
    excerpt: "Exploring how artificial intelligence is transforming the way we write, review, and maintain code.",
    date: "2025-12-10",
    slug: "ai-software-development",
  },
]

export function BlogSection() {
  return (
    <section id="blog" className="py-24 bg-secondary/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm font-medium text-muted-foreground mb-4 tracking-wide uppercase">Blog</h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-12">Latest articles</h3>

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
                    <CardDescription className="text-muted-foreground leading-relaxed">{post.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="p-0 h-auto text-foreground hover:text-muted-foreground">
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
  )
}
