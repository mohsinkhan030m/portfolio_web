import { useState } from "react";
import { Badge } from "@/components/ui/badge";

const categories = ["All", "Computer Vision", "Automation", "Deep Learning", "Blockchain"];

const projects = [
  {
    title: "OmniWrite",
    subtitle: "Multilingual Handwritten Character Recognition",
    description:
      "A CNN-based system capable of recognizing handwritten characters across multiple languages.",
    tags: ["Computer Vision", "Deep Learning"],
    technologies: ["Python", "TensorFlow", "CNN", "OpenCV"],
  },
  {
    title: "Hollywood Actors Face Recognition",
    subtitle: "Celebrity Face Detection & Recognition",
    description:
      "Deep learning model trained to identify and classify faces of Hollywood celebrities.",
    tags: ["Computer Vision", "Deep Learning"],
    technologies: ["Python", "Keras", "CNN", "Face Recognition"],
  },
  {
    title: "Automated Grid Trading Bot",
    subtitle: "HyperLiquid Trading Automation",
    description:
      "Automated cryptocurrency trading bot implementing grid trading strategy.",
    tags: ["Automation"],
    technologies: ["Python", "Streamlit", "REST API", "Trading"],
  },
  {
    title: "Automated ADA Transactions",
    subtitle: "Cardano Blockchain Automation",
    description:
      "Python automation system for ADA cryptocurrency transactions on Cardano blockchain.",
    tags: ["Automation", "Blockchain"],
    technologies: ["Python", "PyCardano", "Blockchain", "Cryptography"],
  },
  {
    title: "AI Agro Advisory Platform",
    subtitle: "Final Year Project",
    description:
      "AI-powered platform providing agricultural advice and crop recommendations.",
    tags: ["Deep Learning"],
    technologies: ["Python", "Machine Learning", "AI", "Agriculture"],
  },
  {
    title: "ML Prediction Projects",
    subtitle: "Boston Housing & Breast Cancer",
    description:
      "Machine learning projects for regression and classification tasks.",
    tags: ["Deep Learning"],
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy"],
  },
];

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.tags.includes(activeFilter));

  return (
    <section id="projects" className="section-padding bg-secondary/20">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-medium mb-2">MY WORK</p>
          <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
            A showcase of my AI and software development projects
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:bg-primary/20 hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="card-glass rounded-xl overflow-hidden group transition-all duration-300 hover:-translate-y-2 hover:border-primary/50"
            >
              <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center overflow-hidden">
                <div className="text-5xl font-bold text-primary/30 transition-transform duration-300 group-hover:scale-110">
                  {project.title.slice(0, 2).toUpperCase()}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-primary text-sm mb-3">{project.subtitle}</p>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <Badge key={techIndex} variant="secondary" className="text-xs px-2 py-1">
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge variant="secondary" className="text-xs px-2 py-1">
                      +{project.technologies.length - 3}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
