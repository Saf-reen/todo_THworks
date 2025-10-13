import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Sparkles, Shield, Zap, TrendingUp } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center space-y-8 mb-20 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm mb-4">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>Scalable Web Application</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">TaskFlow Pro</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8">
            A modern task management platform with secure authentication, real-time updates, and beautiful design
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={() => navigate("/auth")}
              size="lg"
              className="gradient-primary hover:opacity-90 transition-opacity text-lg px-8 py-6"
            >
              Get Started
            </Button>
            <Button
              onClick={() => navigate("/auth")}
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6"
            >
              Sign In
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: Shield,
              title: "Secure Authentication",
              description: "JWT-based authentication with bcrypt password hashing for maximum security",
            },
            {
              icon: Zap,
              title: "Real-time Updates",
              description: "Instant synchronization across all your devices with live data updates",
            },
            {
              icon: TrendingUp,
              title: "Scalable Architecture",
              description: "Built with production-ready infrastructure that scales with your needs",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="glass-card p-8 hover-lift animate-fade-in"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="inline-flex p-3 rounded-xl gradient-primary mb-4">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="glass-card p-8 md:p-12 text-center animate-fade-in">
          <h2 className="text-3xl font-bold mb-4">Built with Modern Technologies</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Powered by React, TypeScript, Tailwind CSS, and Lovable Cloud for a seamless full-stack experience
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {["React.js", "TypeScript", "Tailwind CSS", "Lovable Cloud", "PostgreSQL", "JWT Auth"].map((tech, i) => (
              <div
                key={i}
                className="px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
