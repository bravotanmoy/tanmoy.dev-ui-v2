"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { 
  Code2, 
  Database, 
  Globe, 
  Layers, 
  Layout, 
  Server, 
  Settings, 
  Smartphone, 
  Terminal, 
  Blocks
} from "lucide-react"

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Layout className="w-6 h-6 text-blue-500" />,
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"],
  },
  {
    title: "Backend & Systems",
    icon: <Server className="w-6 h-6 text-emerald-500" />,
    skills: ["Laravel", "Node.js", "Python", "Go", "Redis", "Supabase"],
  },
  {
    title: "Database & Cloud",
    icon: <Database className="w-6 h-6 text-amber-500" />,
    skills: ["PostgreSQL", "MySQL", "MongoDB", "AWS", "Docker", "CI/CD"],
  },
  {
    title: "Technical Expertise",
    icon: <Settings className="w-6 h-6 text-rose-500" />,
    skills: ["System Architecture", "API Design", "Performance Optimization", "Workflow Automation"],
  },
]

export function Skills() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {skillCategories.map((category, index) => (
        <motion.div
          key={category.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="p-8 rounded-[2rem] border bg-card hover:shadow-xl transition-all group"
        >
          <div className="mb-6 p-4 rounded-2xl bg-muted w-fit group-hover:scale-110 transition-transform">
            {category.icon}
          </div>
          <h3 className="text-xl font-bold mb-6">{category.title}</h3>
          <div className="flex flex-wrap gap-2">
            {category.skills.map(skill => (
              <span 
                key={skill} 
                className="px-3 py-1 text-xs font-medium rounded-full bg-muted border border-border hover:border-primary/30 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
