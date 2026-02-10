import { Linkedin, Github } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ali-sahito-a9103b2a7/",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/alisahito17",
  },
];

const Footer = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <footer className="w-full bg-[#0a0a0a] border-t border-white/5 py-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8 md:gap-0">

          <div className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="text-xs font-medium text-gray-400 hover:text-cyan-400 transition-all duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex justify-center">
            <p className="text-[11px] tracking-[0.2em] uppercase text-gray-500 font-semibold whitespace-nowrap">
              © {new Date().getFullYear()} All rights reserved
            </p>
          </div>

          <div className="flex justify-center md:justify-end gap-3">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="group p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/50 hover:scale-110 hover:shadow-lg transition-all duration-300"
                title={link.label}
              >
                <link.icon className="w-4 h-4 text-gray-400 group-hover:text-cyan-400 transition-colors duration-300" />
              </a>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;