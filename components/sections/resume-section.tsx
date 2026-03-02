"use client";

import { motion } from "framer-motion";
import { Download, FileText, Maximize2, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function ResumeSection() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  return (
    <section id="resume" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm font-medium text-muted-foreground mb-4 tracking-wide uppercase">
            Resume
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
            My Resume
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            View my resume below or download a copy for your reference.
          </p>

          <div className="flex flex-wrap gap-3 mb-6">
            <Button variant="outline" asChild>
              <a href="/Atul%20Shukla%20(10).pdf" download>
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </a>
            </Button>
            <Button
              variant="outline"
              onClick={() => setIsFullscreen(!isFullscreen)}
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="mr-2 h-4 w-4" />
                  Exit Fullscreen
                </>
              ) : (
                <>
                  <Maximize2 className="mr-2 h-4 w-4" />
                  Fullscreen
                </>
              )}
            </Button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className={`relative bg-card border border-border rounded-lg overflow-hidden shadow-lg transition-all duration-300 ${
              isFullscreen ? "fixed inset-0 z-50 rounded-none m-0" : ""
            }`}
          >
            {isFullscreen && (
              <div className="absolute top-4 right-4 z-10">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setIsFullscreen(false)}
                >
                  <Minimize2 className="mr-2 h-4 w-4" />
                  Exit Fullscreen
                </Button>
              </div>
            )}
            <div
              className={`w-full ${
                isFullscreen
                  ? "h-screen"
                  : "h-[600px] sm:h-[750px] lg:h-[900px]"
              }`}
            >
              <iframe
                src="/Atul%20Shukla%20(10).pdf"
                title="Atul Shukla Resume"
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>

          {/* Fallback for mobile browsers that don't support PDF embedding */}
          <noscript>
            <div className="mt-6 p-6 bg-secondary/30 rounded-lg text-center">
              <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground mb-4">
                PDF viewer is not available. Please download the resume to view
                it.
              </p>
              <Button asChild>
                <a href="/Atul%20Shukla%20(10).pdf" download>
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </div>
          </noscript>
        </motion.div>
      </div>
    </section>
  );
}
