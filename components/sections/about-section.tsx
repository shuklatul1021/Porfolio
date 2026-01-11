"use client";

import { motion } from "framer-motion";

const skills = [
  "Java",
  "Python",
  "JavaScript",
  "TypeScript",
  "C/C++",
  "Node.js",
  "React.js",
  "Express.js",
  "Flask",
  "Django",
  "Bootstrap",
  "HTML5",
  "CSS3",
  "AWS",
  "Google Cloud Platform",
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  "Cloud Spanner",
  "Git",
  "Docker",
  "CI/CD",
  "GitHub Actions",
  "Nginx",
  "Kubernetes",
  "Prometheus",
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm font-medium text-muted-foreground mb-4 tracking-wide uppercase">
            About
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-8">
            A bit about me
          </h3>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                {"I'm"} a passionate software developer with a keen interest in
                system design and research. My journey in technology began with
                a curiosity about how things work, which evolved into a career
                building robust, scalable applications.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I specialize in creating efficient solutions that bridge the gap
                between complex technical requirements and user-friendly
                interfaces. My approach combines solid engineering principles
                with innovative thinking.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When {"I'm"} not coding, you can find me exploring the latest
                research papers, contributing to open-source projects, or
                writing about technology on my blog.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-foreground mb-6">
                Skills & Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="px-4 py-2 bg-background border border-border rounded-full text-sm text-foreground hover:bg-accent transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
