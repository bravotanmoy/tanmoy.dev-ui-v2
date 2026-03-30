import { Navigation } from "@/components/navigation";
import { Skills as SkillsComponent } from "@/components/skills";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Expertise | Tanmoy",
  description: "Technical stack and architecture expertise of Tanmoy.",
};

export default function SkillsPage() {
  return (
    <main className="relative min-h-screen bg-background font-sans antialiased overflow-x-hidden pt-32">
      <Navigation />
      
      {/* Ambient background glow */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-linear-to-b from-primary/10 via-background to-background pointer-events-none" />

      <section className="relative z-10 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-16">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
              Technical <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-blue-600 dark:to-cyan-400">Expertise</span>
            </h1>
            <div className="w-20 h-1.5 bg-primary/80 rounded-full mb-8" />
            <p className="text-xl text-muted-foreground leading-relaxed">
              I specialize in end-to-end full-stack development, modern deployment pipelines, 
              and robust scalable architectures. Here's a breakdown of my toolkit and workflows.
            </p>
          </div>
          
          <SkillsComponent />
        </div>
      </section>
    </main>
  );
}
