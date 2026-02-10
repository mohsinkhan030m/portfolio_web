import { Brain, Eye, Bot, BarChart3 } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "Machine Learning & Deep Learning",
    description:
      "Building intelligent models for prediction, classification, and pattern recognition using state-of-the-art algorithms and neural networks.",
  },
  {
    icon: Eye,
    title: "Computer Vision Applications",
    description:
      "Developing image processing solutions including object detection, character recognition, and face recognition systems.",
  },
  {
    icon: Bot,
    title: "AI-Powered Automation",
    description:
      "Creating intelligent scripts and bots for automated trading, data processing, and workflow optimization.",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Dashboards",
    description:
      "Building interactive dashboards and applications using Streamlit and modern frameworks for data visualization and insights.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2">WHAT I OFFER</p>
          <h2 className="text-3xl md:text-4xl font-bold">My Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
            End-to-end AI & software solutions tailored to your specific needs
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="card-glass rounded-xl p-8 group hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
