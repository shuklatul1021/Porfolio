"use client";

import { motion } from "framer-motion";
import {
  Download,
  FileText,
  Maximize2,
  Minimize2,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ResumePage() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-secondary/30 py-12"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Button
            variant="ghost"
            onClick={() => router.push("/")}
            className="mb-6 -ml-2 hover:bg-accent"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4"
          >
            My Resume
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl"
          >
            View my resume below or download a copy for your reference.
          </motion.p>
        </div>
      </motion.div>

      {/* Content */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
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

          <div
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
                src="/Atul_Shukla_Resume_A.pdf"
                title="Atul Shukla Resume"
                className="w-full h-full border-0"
              />
            </div>
          </div>

          {/* Fallback */}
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
    </div>
  );
}
