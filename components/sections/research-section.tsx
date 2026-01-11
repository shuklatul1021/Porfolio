"use client"

import { motion } from "framer-motion"
import { Download, ExternalLink, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const researchPapers = [
  {
    title: "HoloSphere A Platform for Converting Messages into Holographic Communication",
    description:
      "This study presents a web browser-enabled video messaging platform that converts traditional two-dimensional messaging into an engaging hologram-like visual communication. The system allows users to capture audio-video messages within a browser utilizing WebRTC and the MediaRecorder API. These recorded videos are then compressed, safely saved on cloud storage and displayed on the recipient's device through Three.js/WebGL creating a floating hologram effect based on the Pepper's Ghost illusion. The optional background elimination enhances authenticity by enabling users to look like floating holograms. In contrast to AR/VR technologies that need dedicated equipment the suggested approach is lightweight compatible with multiple devices and adaptable, for upcoming mixed-reality interactions. This study assesses its design, development process, efficiency indicators and prospective influence on digital communication",
    year: 2025,
    month : "December",
    link: "https://www.researchgate.net/publication/398952542_HoloSphere_A_Platform_for_Converting_Messages_into_Holographic_Communication?channel=doi&amp;linkId=694963a327359023a00ef61f&amp;showFulltext=true",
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
                        <span className="text-sm font-medium text-muted-foreground">{paper.month} {paper.year}</span>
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
                        <a href={paper.link} target="_blank" rel="noopener noreferrer">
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
