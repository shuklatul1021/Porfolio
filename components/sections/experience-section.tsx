"use client"

import { motion } from "framer-motion"

const experiences = [
  {
    company: "Tech Innovations Inc.",
    role: "Senior Software Engineer",
    period: "2024 — Present",
    description:
      "Leading the development of scalable microservices architecture, mentoring junior developers, and driving technical decisions for core platform components.",
    skills: ["Go", "Kubernetes", "PostgreSQL", "gRPC"],
  },
  {
    company: "StartupXYZ",
    role: "Full Stack Developer",
    period: "2022 — 2024",
    description:
      "Built and maintained customer-facing applications using React and Node.js. Implemented CI/CD pipelines and improved deployment processes.",
    skills: ["React", "Node.js", "MongoDB", "AWS"],
  },
  {
    company: "Digital Solutions Ltd.",
    role: "Software Developer",
    period: "2020 — 2022",
    description:
      "Developed backend services and APIs for enterprise clients. Collaborated with cross-functional teams to deliver high-quality software solutions.",
    skills: ["Python", "Django", "Redis", "Docker"],
  },
]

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
          <h2 className="text-sm font-medium text-muted-foreground mb-4 tracking-wide uppercase">Experience</h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-12">Work history</h3>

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
                  className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-3 h-3 bg-foreground rounded-full border-4 border-background" />

                  {/* Content */}
                  <div className={`flex-1 pl-8 md:pl-0 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <span className="text-sm font-medium text-muted-foreground">{exp.period}</span>
                    <h4 className="text-xl font-semibold text-foreground mt-1">{exp.role}</h4>
                    <p className="text-foreground/80 font-medium">{exp.company}</p>
                    <p className="text-muted-foreground mt-3 leading-relaxed">{exp.description}</p>
                    <div className={`flex flex-wrap gap-2 mt-4 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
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
  )
}
