import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen font-sans antialiased overflow-x-hidden bg-background">
      <Navigation />
      <Hero />
      
      {/* At A Glance Experience */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col md:flex-row gap-8 items-center justify-between p-8 md:p-12 rounded-[2.5rem] bg-card/40 backdrop-blur-xl border border-border/50 shadow-2xl relative overflow-hidden group">
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-primary/20 rounded-full blur-[80px] group-hover:bg-primary/30 transition-colors" />
            
            <div className="flex-1 space-y-4">
              <h3 className="text-3xl font-extrabold tracking-tight">6+ Years of Excellence</h3>
              <p className="text-muted-foreground text-lg max-w-lg">
                Delivering high-performance backend systems, REST APIs, and modern frontend 
                interfaces for leading tech companies.
              </p>
            </div>

            <div className="flex gap-4 md:gap-8 flex-wrap justify-center relative z-10">
              <div className="text-center">
                <div className="text-4xl font-black mb-1 text-transparent bg-clip-text bg-linear-to-b from-foreground to-foreground/50">2022+</div>
                <div className="text-sm font-bold text-primary uppercase tracking-widest">Flight Expert</div>
              </div>
              <div className="w-px bg-border/50 hidden md:block" />
              <div className="text-center">
                <div className="text-4xl font-black mb-1 text-transparent bg-clip-text bg-linear-to-b from-foreground to-foreground/50">2019+</div>
                <div className="text-sm font-bold text-primary uppercase tracking-widest">IT Corner</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Navigation Cards below Hero */}
      <section className="py-24 bg-muted/20 relative z-10 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <Link href="/projects" className="group p-8 rounded-3xl border bg-card/50 backdrop-blur-md hover:bg-card transition-all hover:shadow-2xl hover:-translate-y-1">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                Projects <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </h3>
              <p className="text-muted-foreground text-sm">Explore my custom software solutions and enterprise systems.</p>
            </Link>

            <Link href="/skills" className="group p-8 rounded-3xl border bg-card/50 backdrop-blur-md hover:bg-card transition-all hover:shadow-2xl hover:-translate-y-1">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                Expertise <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </h3>
              <p className="text-muted-foreground text-sm">Deep dive into my technical stack, architecture, and workflows.</p>
            </Link>

            <Link href="/literature" className="group p-8 rounded-3xl border bg-card/50 backdrop-blur-md hover:bg-card transition-all hover:shadow-2xl hover:-translate-y-1">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                Literature <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </h3>
              <p className="text-muted-foreground text-sm">Listen to the Sunday Suspense audio collection in a custom player.</p>
            </Link>

            <Link href="/contact" className="group p-8 rounded-3xl border bg-card/50 backdrop-blur-md hover:bg-card transition-all hover:shadow-2xl hover:-translate-y-1">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                Contact <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </h3>
              <p className="text-muted-foreground text-sm">Get in touch to discuss your next big custom software project.</p>
            </Link>

          </div>
        </div>
      </section>

      <footer className="py-12 border-t bg-background">
        <div className="container mx-auto px-4 text-center">
          <div className="text-xl font-bold tracking-tighter mb-4">
            Tanmoy<span className="text-primary">.dev</span>
          </div>
          <div className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Tanmoy. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
