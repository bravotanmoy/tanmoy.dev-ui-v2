"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Code, Cpu, Database } from "lucide-react"

import { WorkflowCanvas } from "@/components/workflow-canvas"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-40 dark:opacity-60 pointer-events-none">
        <WorkflowCanvas />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <Cpu className="w-3.5 h-3.5" />
            <span>Based in Dhaka, Bangladesh</span>
          </div>

          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Tanmoy <span className="text-transparent bg-clip-text bg-linear-to-b from-primary to-blue-600 dark:to-cyan-400">Biswas</span>
          </motion.h1>

          <motion.h2 
            className="text-2xl md:text-4xl font-bold text-muted-foreground/80 mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Tales of a Software Craftsman
          </motion.h2>

          <motion.p 
            className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            I architect and develop custom software solutions focused on scalability, 
            high-performance APIs, and seamless enterprise workflows.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button size="lg" className="rounded-full h-14 px-8 text-md font-bold group shadow-[0_0_40px_-5px_hsl(var(--primary))] transition-shadow hover:shadow-[0_0_60px_-5px_hsl(var(--primary))] w-full sm:w-auto">
              Download CV
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-md font-bold border-muted-foreground/30 hover:bg-muted/50 w-full sm:w-auto">
              Follow on LinkedIn
            </Button>
          </motion.div>
        </motion.div>

        {/* Workflow Showcase Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-12 text-muted-foreground"
        >
          <div className="flex flex-col items-center gap-2">
            <Code className="w-6 h-6" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Frontend</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Database className="w-6 h-6" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Backend</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Cpu className="w-6 h-6" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Systems</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
