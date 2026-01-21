import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Code, Palette, Zap, ExternalLink, Menu, X, ChevronDown } from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  const projects = [
    {
      title: "Career & Finance Dashboard",
      description: "Full-stack application for tracking budget and job applications with interactive data visualizations and persistent storage.",
      tech: ["React", "Recharts", "Tailwind CSS", "Storage API"],
      github: "https://github.com/yourusername/career-finance-dashboard",
      image: "https://via.placeholder.com/600x400/667eea/ffffff?text=Finance+Dashboard"
    },
    {
      title: "Bank Loan System",
      description: "Java-based banking application implementing loan management, interest calculations, and account operations.",
      tech: ["Java", "OOP", "Financial Algorithms"],
      github: "https://github.com/yourusername/bank-loan-system",
      image: "https://via.placeholder.com/600x400/764ba2/ffffff?text=Banking+System"
    },
    {
      title: "Portfolio Website",
      description: "Modern, responsive portfolio site with smooth animations and interactive elements to showcase projects and skills.",
      tech: ["React", "CSS3", "Responsive Design"],
      github: "https://github.com/yourusername/portfolio",
      image: "https://via.placeholder.com/600x400/f093fb/ffffff?text=Portfolio+Site"
    }
  ];

  const skills = [
    { name: "JavaScript", level: 85 },
    { name: "React", level: 80 },
    { name: "Java", level: 75 },
    { name: "CSS/Tailwind", level: 85 },
    { name: "Git/GitHub", level: 70 },
    { name: "Node.js", level: 65 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              YourName
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'projects', 'skills', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`text-sm font-medium transition-colors ${
                    activeSection === section
                      ? 'text-purple-400'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-300 hover:text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['home', 'about', 'projects', 'skills', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-slate-800 rounded-md"
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-fadeIn">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-6xl">
              👨‍💻
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-slideUp">
            Hi, I'm <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Your Name
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 animate-slideUp">
            Full-Stack Developer | Problem Solver | Tech Enthusiast
          </p>
          
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto animate-slideUp">
            I build modern web applications with clean code and intuitive design. 
            Passionate about creating solutions that make a difference.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-slideUp">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 border-2 border-purple-400 text-purple-400 rounded-lg font-medium hover:bg-purple-400 hover:text-white transition-all"
            >
              Get In Touch
            </button>
          </div>

          <div className="flex justify-center gap-6 animate-slideUp">
            <a href="https://github.com/yourusername" className="text-gray-400 hover:text-purple-400 transition-colors">
              <Github size={28} />
            </a>
            <a href="https://linkedin.com/in/yourusername" className="text-gray-400 hover:text-purple-400 transition-colors">
              <Linkedin size={28} />
            </a>
            <a href="mailto:your@email.com" className="text-gray-400 hover:text-purple-400 transition-colors">
              <Mail size={28} />
            </a>
          </div>

          <div className="mt-16 animate-bounce">
            <ChevronDown size={32} className="mx-auto text-gray-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
            About <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Me</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg flex items-center justify-center mb-6">
                <Code size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Development</h3>
              <p className="text-gray-400">
                I specialize in building full-stack applications with modern technologies. 
                From Java backend systems to React frontend experiences, I love creating 
                solutions that are both functional and beautiful.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-orange-400 rounded-lg flex items-center justify-center mb-6">
                <Palette size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Design</h3>
              <p className="text-gray-400">
                Clean, intuitive design is at the heart of everything I build. 
                I believe great user experience comes from understanding both the 
                technical and human side of software development.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg flex items-center justify-center mb-6">
                <Zap size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Problem Solving</h3>
              <p className="text-gray-400">
                Every project is a puzzle waiting to be solved. I thrive on breaking 
                down complex problems into elegant, efficient solutions that users love.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-400 rounded-lg flex items-center justify-center mb-6">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Always Learning</h3>
              <p className="text-gray-400">
                Technology never stops evolving, and neither do I. Currently exploring 
                new frameworks, best practices, and ways to write better, cleaner code.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
            Featured <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Projects</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-purple-500/20 hover:border-purple-500/50 transition-all hover:transform hover:scale-105 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-4 text-sm">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors text-sm"
                    >
                      <Github size={16} />
                      Code
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors text-sm"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
            Technical <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Skills</span>
          </h2>

          <div className="space-y-6">
            {skills.map((skill, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-white font-medium">{skill.name}</span>
                  <span className="text-purple-400 font-medium">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {['HTML/CSS', 'REST APIs', 'Responsive Design', 'Version Control', 'Agile', 'Problem Solving', 'UI/UX', 'Testing'].map((skill, i) => (
              <div
                key={i}
                className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-4 text-center border border-purple-500/20 hover:border-purple-500/50 transition-all"
              >
                <span className="text-gray-300">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-2xl mx-auto w-full text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let's Work <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Together</span>
          </h2>

          <p className="text-xl text-gray-400 mb-12">
            Have a project in mind or want to collaborate? I'd love to hear from you!
          </p>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-purple-500/20 mb-8">
            <div className="space-y-6">
              <div className="flex items-center justify-center gap-4 text-gray-300">
                <Mail size={24} className="text-purple-400" />
                <a href="mailto:your@email.com" className="hover:text-purple-400 transition-colors">
                  your@email.com
                </a>
              </div>
              <div className="flex items-center justify-center gap-4 text-gray-300">
                <Github size={24} className="text-purple-400" />
                <a href="https://github.com/yourusername" className="hover:text-purple-400 transition-colors">
                  github.com/yourusername
                </a>
              </div>
              <div className="flex items-center justify-center gap-4 text-gray-300">
                <Linkedin size={24} className="text-purple-400" />
                <a href="https://linkedin.com/in/yourusername" className="hover:text-purple-400 transition-colors">
                  linkedin.com/in/yourusername
                </a>
              </div>
            </div>
          </div>

          <a
            href="mailto:your@email.com"
            className="inline-block px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105"
          >
            Send Me a Message
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900/50 backdrop-blur-sm border-t border-purple-500/20 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2025 Your Name. Built with React and passion.
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;
