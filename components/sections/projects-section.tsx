"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const projects = [
  {
    title: "Grind – Online Coding Platform",
    description:
      "Full-stack competitive programming platform where users solve DSA problems, join contests, and run code in multiple languages through a secure online compiler. Supports 500+ registered users with 99.8% uptime, handling 100,000+ API calls and 10,000+ code submissions daily across 8 programming languages.",
    tech: [
      "React 19",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "E2B Sandbox",
      "Turborepo",
      "AWS",
    ],
    github: "https://github.com",
    live: "https://grind.org.in/",
  },
  {
    title: "Flash – AI-Driven Website Generator",
    description:
      "AI-powered platform that lets users generate and deploy complete full-stack web applications in under 3 minutes through natural language prompts. Integrates AI-based prompt analysis to generate production-ready codebases including frontend (Next.js), backend (Node.js + Express), and PostgreSQL schemas with automated deployment pipelines.",
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "NextAuth",
      "AWS EC2",
      "GitHub Actions",
    ],
    github: "https://github.com",
    live: "https://example.com",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm font-medium text-muted-foreground mb-4 tracking-wide uppercase">
            Projects
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-12">
            Selected work
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full bg-card hover:bg-accent/50 transition-colors border-border group">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-foreground group-hover:text-foreground">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline" size="sm" asChild>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="mr-2 h-4 w-4" />
                          Code
                        </a>
                      </Button>
                      {project.live && (
                        <Button variant="outline" size="sm" asChild>
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Live
                          </a>
                        </Button>
                      )}
                    </div>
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
