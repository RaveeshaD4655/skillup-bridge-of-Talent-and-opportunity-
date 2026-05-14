import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { ArrowRight, Briefcase, GraduationCap, Building2, Sparkles, Users, TrendingUp, CheckCircle } from "lucide-react";
import heroImage from "@/assets/hero-illustration.jpg";
import aiImage from "@/assets/ai-matching.jpg";

const features = [
  { icon: Briefcase, title: "Smart Job Matching", desc: "AI analyzes your skills and recommends the best-fit opportunities." },
  { icon: GraduationCap, title: "Skill Gap Analysis", desc: "Identify gaps between your skills and market demand." },
  { icon: Building2, title: "Institute Connect", desc: "Partner with top higher education institutions for talent pipeline." },
  { icon: Sparkles, title: "AI-Powered Insights", desc: "Get personalized career guidance powered by AI." },
  { icon: Users, title: "Candidate Discovery", desc: "Find top talent filtered by skills, education & experience." },
  { icon: TrendingUp, title: "Learning Paths", desc: "Curated learning paths to upskill for your dream role." },
];

const stats = [];

const Index = () => {
  const { user } = useAuth();

  const dashboardRoute = user
    ? user.role === "student" ? "/student-dashboard"
    : user.role === "company" ? "/company-dashboard"
    : "/university-dashboard"
    : null;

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
          {user && (
            <Link to={dashboardRoute!} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
              Dashboard <ArrowRight className="h-4 w-4" />
            </Link>
          )}
          {user && (
            <Link to="/home" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground text-sm font-medium hover:bg-accent transition-colors">
              Home
            </Link>
          )}
          {!user && (
            <>
              <Link to="/login" className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-accent transition-colors">
                Sign In
              </Link>
              <Link to="/register" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                Get Started <ArrowRight className="h-4 w-4" />
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-info/5" />
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Sparkles className="h-4 w-4" /> AI-Powered Career Platform
              </div>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold text-foreground leading-tight">
                Bridge the Gap Between <span className="text-primary">Talent</span> & <span className="text-primary">Opportunity</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                SkillUp connects students, higher education institutions, and companies with AI-driven skill matching, career insights, and smart recruitment.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/register" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-elevated hover:shadow-modal">
                  Start for Free <ArrowRight className="h-5 w-5" />
                </Link>
                <Link to="/login" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-semibold hover:bg-accent transition-colors">
                  Log In
                </Link>
              </div>
              <div className="flex gap-6 pt-4">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="text-2xl font-bold text-primary">{s.value}</p>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img src={heroImage} alt="SkillUp platform connecting students, higher education institutions and companies" width={1280} height={720} className="rounded-2xl shadow-elevated" />

            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">Everything You Need to Succeed</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Powerful tools for students, higher education institutions, and companies — all powered by AI.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-card rounded-xl border border-border p-6 hover:shadow-elevated transition-all hover:-translate-y-1 group">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* AI Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <img src={aiImage} alt="AI-powered skill matching" width={640} height={640} loading="lazy" className="rounded-2xl shadow-elevated" />
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">AI That Understands Your Potential</h2>
              <p className="text-muted-foreground">Our system analyzes your skills, experience, and career goals to predict the best job matches — giving you a competitive edge.</p>
              <ul className="space-y-3">
                {["Personalized job recommendations", "Skill gap identification", "Learning path suggestions", "Career growth predictions"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground">
                    <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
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

export default Index;
