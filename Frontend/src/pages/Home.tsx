import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, CheckCircle } from "lucide-react";
import heroImage from "@/assets/hero-illustration.jpg";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="h-16 border-b border-border bg-card/80 backdrop-blur-md flex items-center px-4 lg:px-8 sticky top-0 z-30">
        <Link to="/" className="flex items-center gap-2 mr-auto">
          <span className="text-xl font-bold text-foreground tracking-tight">
            Skill<span className="text-primary">Up</span>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/login" className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-accent transition-colors">
            Sign In
          </Link>
          <Link to="/register" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
            Get Started <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-info/5" />
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Sparkles className="h-4 w-4" /> Welcome to SkillUp
              </div>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold text-foreground leading-tight">
                Your Career Journey <span className="text-primary">Starts Here</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Discover opportunities, develop skills, and connect with top companies and higher education institutions.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/register" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-elevated hover:shadow-modal">
                  Start for Free <ArrowRight className="h-5 w-5" />
                </Link>
                <Link to="/login" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-semibold hover:bg-accent transition-colors">
                  Log In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-card">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-sm font-bold text-foreground">Skill<span className="text-primary">Up</span></span>
          <p className="text-xs text-muted-foreground">© 2026 SkillUp. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
