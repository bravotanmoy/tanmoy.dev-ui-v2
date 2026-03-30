"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Mail, MapPin, MessageSquare, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function Contact() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div>
            <h3 className="text-3xl font-bold mb-4">Get in Touch</h3>
            <p className="text-muted-foreground text-lg">
              Have a custom software project in mind? Let's discuss how we can 
              build a robust solution tailored to your needs.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4 p-6 rounded-3xl bg-muted/50 border group hover:border-primary/30 transition-colors">
              <div className="p-3 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Email</h4>
                <p className="text-muted-foreground">hello@tanmoy.dev</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-3xl bg-muted/50 border group hover:border-primary/30 transition-colors">
              <div className="p-3 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Location</h4>
                <p className="text-muted-foreground">Remote / Dhaka, Bangladesh</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-3xl bg-muted/50 border group hover:border-primary/30 transition-colors">
              <div className="p-3 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Social</h4>
                <p className="text-muted-foreground">GitHub / LinkedIn / Twitter</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="p-8 md:p-12 rounded-[2.5rem] border bg-card shadow-2xl relative"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="John Doe" className="rounded-xl h-12 bg-muted/50 border-none" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="john@example.com" className="rounded-xl h-12 bg-muted/50 border-none" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" placeholder="Project Discussion" className="rounded-xl h-12 bg-muted/50 border-none" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea 
                id="message" 
                placeholder="Tell me about your project..." 
                className="min-h-[150px] rounded-2xl bg-muted/50 border-none resize-none pt-4"
              />
            </div>

            <Button size="lg" className="w-full rounded-2xl h-14 text-md font-bold group shadow-lg shadow-primary/20">
              Send Message
              <Send className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
