import { Navigation } from "@/components/navigation";
import { Projects as ProjectsList } from "@/components/projects";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Tanmoy",
  description: "A showcase of custom software solutions, enterprise systems, and technical workflows built by Tanmoy.",
};

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen bg-background font-sans antialiased overflow-x-hidden pt-32">
      <Navigation />
      
      {/* Ambient background glow */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-linear-to-b from-primary/10 via-background to-background pointer-events-none" />

      <section className="relative z-10 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-16">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
              Selected <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-blue-600 dark:to-cyan-400">Works</span>
            </h1>
            <div className="w-20 h-1.5 bg-primary/80 rounded-full mb-8" />
            <p className="text-xl text-muted-foreground leading-relaxed">
              Explore my latest projects, ranging from robust enterprise resource planning systems
              to high-performance audio streaming architectures. Each custom software solution is built
              with scalability and clean code in mind.
            </p>
          </div>
          
          <ProjectsList />
        </div>
      </section>
    </main>
  );
}
