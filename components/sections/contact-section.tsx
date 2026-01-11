"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, Github, Linkedin, Twitter, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    // Reset form
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm font-medium text-muted-foreground mb-4 tracking-wide uppercase">Contact</h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
            {"Let's"} work together
          </h3>
          <p className="text-muted-foreground mb-12 max-w-xl">
            {"I'm"} always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-background border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Your message..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="bg-background border-border resize-none"
                />
              </div>
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Send Message
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-4">Get in touch</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Feel free to reach out through the form or connect with me on social media. {"I'll"} get back to you
                  as soon as possible.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-foreground mb-4">Social</h4>
                <div className="flex flex-col gap-4">
                  <a
                    href="mailto:hello@atulshukla.com"
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <div className="p-2 bg-secondary rounded-lg group-hover:bg-accent transition-colors">
                      <Mail className="h-5 w-5" />
                    </div>
                    <span>atulshukla1021@gmail.com</span>
                  </a>
                  <a
                    href="https://github.com/shuklatul1021"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <div className="p-2 bg-secondary rounded-lg group-hover:bg-accent transition-colors">
                      <Github className="h-5 w-5" />
                    </div>
                    <span>GitHub</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/atul-shukla-2584b8287/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <div className="p-2 bg-secondary rounded-lg group-hover:bg-accent transition-colors">
                      <Linkedin className="h-5 w-5" />
                    </div>
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href="https://x.com/atulshukla1029"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <div className="p-2 bg-secondary rounded-lg group-hover:bg-accent transition-colors">
                      <Twitter className="h-5 w-5" />
                    </div>
                    <span>Twitter</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
