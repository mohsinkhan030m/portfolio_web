import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Brain, Eye, Bot, BarChart3, ChevronDown } from "lucide-react";
import profilePic from "@/assets/images/alisahito-profile.jpeg";

const stats = [
  { value: "6+", label: "Projects" },
  { value: "2+", label: "Years Experience" },
  { value: "3+", label: "Tech Domains" },
];

const serviceIcons = [
  { icon: Brain, label: "ML & DL" },
  { icon: Eye, label: "Computer Vision" },
  { icon: Bot, label: "AI Automation" },
  { icon: BarChart3, label: "Data Apps" },
];

const HeroSection = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-20"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Text */}
          <div className="flex-1 text-center lg:text-left animate-fade-up">
            <p className="text-primary font-medium mb-4 tracking-wide">
              WELCOME TO MY PORTFOLIO
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
              Hello, I'm <span className="text-gradient">Ali Sahito</span>
            </h1>
            <h2 className="text-xl md:text-2xl text-muted-foreground mb-6">
              AI Developer & Machine Learning Engineer
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Final-year AI student specializing in Machine Learning, Deep Learning,
              and Computer Vision. Passionate about building production-ready AI solutions
              that solve real-world problems.
            </p>

            <div className="flex justify-center lg:justify-start gap-8 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 hover-glow px-8"
                onClick={() => scrollToSection("#projects")}
              >
                View Projects
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 px-8"
                onClick={() => scrollToSection("#contact")}
              >
                Contact Me
              </Button>
            </div>
          </div>

          <div className="flex-shrink-0 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 rounded-full blur-2xl scale-110 animate-pulse-glow" />
              
              <Avatar className="w-64 h-64 md:w-80 md:h-80 border-4 border-primary/50 relative">
                <AvatarImage src={profilePic} alt="Ali Abbas" />
                <AvatarFallback className="bg-secondary text-6xl font-bold text-primary">
                  AA
                </AvatarFallback>
              </Avatar>

              <div
                className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30 animate-spin"
                style={{ animationDuration: "20s" }}
              />
            </div>
          </div>
        </div>

        <div className="mt-16 animate-fade-up" style={{ animationDelay: "0.4s" }}>
          <p className="text-center text-muted-foreground mb-6">What I Do</p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {serviceIcons.map((service, index) => (
              <div key={index} className="flex flex-col items-center gap-2 group cursor-pointer">
                <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground group-hover:text-primary transition-colors">
                  {service.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;