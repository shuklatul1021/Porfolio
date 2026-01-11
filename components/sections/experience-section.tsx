"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    company: "Shtudy Inc",
    role: "AI Engineer Intern",
    period: "July 2024 — September 2024",
    description: [
      "Engineered AI-powered code generation workflows serving 1,000+ daily requests, reducing application deployment time by 30% and achieving 95% deployment success rate",
      "Architected and implemented 15+ RESTful API endpoints for AI agent workflows, enabling seamless automation of coding and deployment processes across multiple environments",
      "Collaborated with 5-member backend team using Agile methodology to enhance server logic, implement CI/CD pipelines with GitHub Actions, and deliver bi-weekly sprint releases",
      "Developed intelligent prompt-to-code translation mechanisms using natural language processing, improving code generation accuracy by 40% and system scalability across 100+ concurrent users",
    ],
    skills: [
      "AI/ML",
      "RESTful APIs",
      "NLP",
      "GitHub Actions",
      "CI/CD",
      "Agile",
      "Node.js",
      "TypeScript",
      "Next.js",
      "PostgreSQL",
      "Docker",
      "GRPC",
      "LangGraph",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-secondary/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm font-medium text-muted-foreground mb-4 tracking-wide uppercase">
            Experience
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-12">
            Work history
          </h3>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-px bg-border" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-3 h-3 bg-foreground rounded-full border-4 border-background" />

                  {/* Content */}
                  <div
                    className={`flex-1 pl-8 md:pl-0 ${
                      index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                    }`}
                  >
                    <span className="text-sm font-medium text-muted-foreground">
                      {exp.period}
                    </span>
                    <h4 className="text-xl font-semibold text-foreground mt-1">
                      {exp.role}
                    </h4>
                    <p className="text-foreground/80 font-medium">
                      {exp.company}
                    </p>
                    <ul className="text-muted-foreground mt-3 leading-relaxed space-y-2 list-disc list-inside">
                      {Array.isArray(exp.description) ? (
                        exp.description.map((bullet, i) => (
                          <li key={i} className="text-sm">
                            {bullet}
                          </li>
                        ))
                      ) : (
                        <li className="text-sm">{exp.description}</li>
                      )}
                    </ul>
                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${
                        index % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-background border border-border rounded-full text-xs font-medium text-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
