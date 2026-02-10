import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GraduationCap, Briefcase, Download } from "lucide-react";

const education = [
  {
    degree: "BSc in Artificial Intelligence",
    institution: "Quaid-e-Awam University",
    period: "2022 – 2026",
    status: "Final Year",
  },
  {
    degree: "Intermediate (Pre-Engineering)",
    institution: "BISE Shaheed Benazir Abad",
    period: "2020 – 2022",
  },
  {
    degree: "Matriculation (Science)",
    institution: "BISE Hyderabad",
    period: "2018 – 2020",
  },
];

const experience = [
  {
    role: "Freelance AI Developer",
    company: "Fiverr",
    period: "Jan 2025 – Present",
    description: "Building custom AI solutions for clients worldwide",
  },
  {
    role: "Front-End Web Developer Intern",
    company: "Qonkar Technology",
    period: "June – July 2024",
    description: "Developed responsive web interfaces and UI components",
  },
];

const technicalSkills = [
  { name: "Python", level: 90 },
  { name: "Machine Learning", level: 85 },
  { name: "Deep Learning", level: 80 },
  { name: "Computer Vision", level: 85 },
  { name: "Java", level: 80 },
];

const softSkills = [
  "Leadership",
  "Communication",
  "Presentation",
  "Team Management",
  "Logical Thinking",
  "Problem Solving",
];

const languages = [
  { name: "English", level: "Fluent", percentage: 80 },
  { name: "Urdu", level: "Native", percentage: 100 },
  { name: "Sindhi", level: "Native", percentage: 100 },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-secondary/20">
      <div className="container mx-auto">

        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-2">GET TO KNOW ME</p>
          <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-10">
            <div>
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-primary" />
                Education
              </h3>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div
                    key={index}
                    className="card-glass rounded-lg p-4 hover:border-primary/50 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-medium">{edu.degree}</h4>
                      {edu.status && (
                        <Badge variant="outline" className="text-primary border-primary">
                          {edu.status}
                        </Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm">{edu.institution}</p>
                    <p className="text-muted-foreground text-xs mt-1">{edu.period}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-primary" />
                Experience
              </h3>
              <div className="space-y-4">
                {experience.map((exp, index) => (
                  <div
                    key={index}
                    className="card-glass rounded-lg p-4 hover:border-primary/50 transition-colors"
                  >
                    <h4 className="font-medium">{exp.role}</h4>
                    <p className="text-primary text-sm">{exp.company}</p>
                    <p className="text-muted-foreground text-xs mt-1">{exp.period}</p>
                    <p className="text-muted-foreground text-sm mt-2">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="/src/assets/Resume/alisahito—RESUME.pdf"
              download
              className="w-full sm:w-auto bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 hover-glow inline-flex items-center justify-center"
            >
              <Download className="w-4 h-4 mr-2" />
              Download CV
            </a>
          </div>

          <div className="space-y-10">
            <div>
              <h3 className="text-xl font-semibold mb-6">Technical Skills</h3>
              <div className="space-y-4">
                {technicalSkills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-6">Soft Skills</h3>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="px-4 py-2 hover:bg-primary/20 transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-6">Languages</h3>
              <div className="space-y-4">
                {languages.map((lang, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">{lang.name}</span>
                      <span className="text-sm text-muted-foreground">{lang.level}</span>
                    </div>
                    <Progress value={lang.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;