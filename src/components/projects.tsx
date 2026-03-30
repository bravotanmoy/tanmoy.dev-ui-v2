"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { ExternalLink, Terminal, Layers, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

const projects = [
  {
    title: "Custom ERP Solution",
    description: "A comprehensive enterprise resource planning system tailored for manufacturing workflows.",
    tags: ["Next.js", "Laravel", "PostgreSQL"],
    icon: <Layers className="w-5 h-5" />,
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Sunday Suspense Player",
    description: "Modern audio player for Radio Mirchi's famous suspense stories with offline support.",
    tags: ["React", "Web Audio API", "Supabase"],
    icon: <Zap className="w-5 h-5" />,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Analytics Engine",
    description: "Real-time data visualization engine for tracking system performance and user metrics.",
    tags: ["Three.js", "GSAP", "TypeScript"],
    icon: <ExternalLink className="w-5 h-5" />,
    className: "md:col-span-1 md:row-span-2",
  },
  {
    title: "Inventory API",
    description: "High-performance RESTful API for managing large-scale stock across multiple warehouses.",
    tags: ["Laravel", "Redis", "Docker"],
    icon: <Terminal className="w-5 h-5" />,
    className: "md:col-span-1 md:row-span-1",
  },
]

export function Projects() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
      {projects.map((project, index) => (
        <motion.div
          key={project.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
          className={cn(
            "group relative overflow-hidden rounded-3xl border bg-card p-8 transition-all hover:shadow-2xl hover:-translate-y-1",
            project.className
          )}
        >
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            {project.icon}
          </div>
          
          <div className="flex flex-col h-full justify-between relative z-10">
            <div>
              <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-muted">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                {project.description}
              </p>
            </div>
            
            <div className="flex items-center gap-4 mt-6">
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors">
                Details <ArrowRightIcon className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Hover Gradient Effect */}
          <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        </motion.div>
      ))}
    </div>
  )
}

function ArrowRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}
