import RegistrationForm from "@/components/RegistrationForm";
import ParticleBackground from "@/components/ParticleBackground";
import { Zap } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Effects */}
      <ParticleBackground />
      <div className="fixed inset-0 cyber-grid pointer-events-none" />
      
      {/* Gradient Orbs */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-12 md:py-20">
        {/* Header */}
        <header className="text-center mb-12 md:mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Online Registration
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-4">
            <span className="text-foreground">Join The </span>
            <span className="text-gradient">Future</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Complete your registration to access the next generation of digital experiences
          </p>
        </header>

        {/* Form */}
        <main className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <RegistrationForm />
        </main>

        {/* Footer */}
        <footer className="text-center mt-12 md:mt-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Futuristic Registration System. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
