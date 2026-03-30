import { Navigation } from "@/components/navigation";
import { Contact as ContactForm } from "@/components/contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Tanmoy",
  description: "Get in touch with Tanmoy for custom software development projects.",
};

export default function ContactPage() {
  return (
    <main className="relative min-h-screen bg-background font-sans antialiased overflow-x-hidden pt-32">
      <Navigation />
      
      {/* Ambient background glow */}
      <div className="absolute top-0 inset-x-0 h-[400px] bg-linear-to-b from-primary/10 via-background to-background pointer-events-none" />

      <section className="relative z-10 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-16 text-center mx-auto">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
              Let's <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-blue-600 dark:to-cyan-400">Connect</span>
            </h1>
            <div className="w-20 h-1.5 bg-primary/80 rounded-full mb-8 mx-auto" />
            <p className="text-xl text-muted-foreground leading-relaxed">
              Ready to take your business to the next level? I'm currently open for 
              new opportunities and consulting. Let me know what you have in mind!
            </p>
          </div>
          
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
