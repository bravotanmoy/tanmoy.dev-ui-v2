import { Navigation } from "@/components/navigation";
import { Literature as LiteraturePlayer } from "@/components/literature";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Literature | Tanmoy",
  description: "Sunday Suspense and classic literature audio collection curated by Tanmoy.",
};

export default function LiteraturePage() {
  return (
    <main className="relative min-h-screen bg-background font-sans antialiased overflow-x-hidden pt-32">
      <Navigation />
      
      {/* Ambient background glow */}
      <div className="absolute top-0 inset-x-0 h-[600px] bg-linear-to-b from-primary/10 via-background to-background pointer-events-none" />

      <section className="relative z-10 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-16 text-center mx-auto">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
              Sunday <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-blue-600 dark:to-cyan-400">Suspense</span>
            </h1>
            <div className="w-20 h-1.5 bg-primary/80 rounded-full mb-8 mx-auto" />
            <p className="text-xl text-muted-foreground leading-relaxed">
              Immerse yourself in my personal collection of audio stories and classic literature. 
              A custom-built player designed for uninterrupted listening.
            </p>
          </div>
          
          <LiteraturePlayer />
        </div>
      </section>
    </main>
  );
}
