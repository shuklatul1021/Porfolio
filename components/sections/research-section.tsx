"use client"

import { motion } from "framer-motion"
import { Download, ExternalLink, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const researchPapers = [
  {
    title: "Optimizing Distributed Systems for Edge Computing",
    description:
      "This paper explores novel approaches to optimize distributed system architectures for edge computing environments, focusing on latency reduction and resource efficiency.",
    year: 2025,
    link: "#",
  },
  {
    title: "Machine Learning Approaches for Code Quality Prediction",
    description:
      "A comprehensive study on using machine learning models to predict code quality metrics and identify potential defects early in the development cycle.",
    year: 2024,
    link: "#",
  },
  {
    title: "Scalable Database Architectures for Real-time Analytics",
    description:
      "Research on designing database systems that can handle high-throughput real-time analytics workloads while maintaining consistency guarantees.",
    year: 2024,
    link: "#",
  },
]

export function ResearchSection() {
  return (
    <section id="research" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm font-medium text-muted-foreground mb-4 tracking-wide uppercase">Research</h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-12">Published papers</h3>

          <div className="space-y-6">
            {researchPapers.map((paper, index) => (
              <motion.div
                key={paper.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-card hover:bg-accent/50 transition-colors border-border">
                  <CardHeader>
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-secondary rounded-lg">
                          <FileText className="h-5 w-5 text-foreground" />
                        </div>
                        <span className="text-sm font-medium text-muted-foreground">{paper.year}</span>
                      </div>
                    </div>
                    <CardTitle className="text-xl font-semibold text-foreground mt-4">{paper.title}</CardTitle>
                    <CardDescription className="text-muted-foreground leading-relaxed">
                      {paper.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-3">
                      <Button variant="outline" size="sm" asChild>
                        <a href={paper.link}>
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View Paper
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <a href={paper.link} download>
                          <Download className="mr-2 h-4 w-4" />
                          Download PDF
                        </a>
                      </Button>
                    </div>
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
