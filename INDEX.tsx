import React, { useState, useEffect } from "react";
import Head from "next/head";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { 
  Menu, 
  X, 
  Github, 
  Linkedin, 
  Mail, 
  ChevronDown, 
  Download, 
  Briefcase,
  ArrowRight,
  Code2,
  Database,
  BarChart3,
  Settings,
  Factory,
  Workflow,
  PackageSearch,
  Wrench,
  LineChart,
  Calendar,
  MapPin,
  ExternalLink,
  XIcon,
  Award,
  Send,
  ChevronUp
} from "lucide-react";

// --- Types ---
interface NavItem {
  label: string;
  href: string;
}

interface SkillCategory {
  name: string;
  icon: React.ElementType;
  color: string;
}

interface SoftwareTool {
  name: string;
  icon: React.ReactNode;
}

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  description: string;
  details: string[];
  icon: React.ElementType;
  color: string;
}

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  image: string;
  technologies: string[];
  github?: string;
  demo?: string;
}

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  category: string;
}

// --- Constants ---
const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certificates", href: "#certificates" },
];

const SKILL_CATEGORIES: SkillCategory[] = [
  { name: "Industrial Engineering", icon: Factory, color: "text-blue-400" },
  { name: "Lean Manufacturing", icon: Workflow, color: "text-emerald-400" },
  { name: "Supply Chain Optimization", icon: PackageSearch, color: "text-purple-400" },
  { name: "Maintenance Engineering", icon: Wrench, color: "text-orange-400" },
  { name: "Data Analysis", icon: LineChart, color: "text-cyan-400" },
];

const SOFTWARE_TOOLS: SoftwareTool[] = [
  { name: "Python", icon: <Code2 size={24} /> },
  { name: "Excel", icon: <BarChart3 size={24} /> },
  { name: "Power BI", icon: <BarChart3 size={24} /> },
  { name: "SQL", icon: <Database size={24} /> },
  { name: "Jira", icon: <Settings size={24} /> },
  { name: "SAP", icon: <Factory size={24} /> },
  { name: "SolidWorks", icon: <Settings size={24} /> },
  { name: "Tableau", icon: <BarChart3 size={24} /> },
];

const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "oncf",
    company: "ONCF – Technicentre de Maintenance de Casablanca",
    role: "Industrial Engineering Intern",
    location: "Casablanca, Morocco",
    period: "Summer 2024",
    description: "Worked on maintenance process analysis and operational performance improvement inside the rolling stock maintenance center.",
    details: [
      "Observation and analysis of train systems including braking systems, air conditioning, door systems and onboard electrical systems.",
      "Lean Manufacturing project to optimize the duration of General Visits (VG and GVG) in train maintenance operations."
    ],
    icon: Factory,
    color: "blue"
  },
  {
    id: "cmcp",
    company: "CMCP International Paper – Agadir",
    role: "Industrial Engineering Intern – Maintenance Optimization",
    location: "Agadir, Morocco",
    period: "Winter 2023",
    description: "Optimization of the productivity of a BOBST Martin DRO1628 flexographic printing and die cutting machine using TPM methodology.",
    details: [
      "Pareto analysis of production losses",
      "Identification of critical subsystems",
      "Improvement proposals for feeder and reception units"
    ],
    icon: Settings,
    color: "emerald"
  }
];

const PROJECTS_DATA: Project[] = [
  {
    id: "oncf-project",
    title: "Lean Maintenance Optimization – ONCF",
    category: "Lean Manufacturing",
    description: "Optimization of train maintenance processes using lean methodologies to reduce General Visit durations.",
    fullDescription: "A comprehensive lean manufacturing project focused on optimizing the duration of General Visits (VG and GVG) in train maintenance operations at ONCF Technicentre. The project involved detailed process mapping, waste identification, and implementation of continuous improvement strategies to enhance operational efficiency.",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=80",
    technologies: ["Lean Manufacturing", "Process Mapping", "KPI Analysis", "VSM"],
    github: "#",
    demo: "#"
  },
  {
    id: "bobst-project",
    title: "TPM Productivity Improvement – BOBST DRO2 Machine",
    category: "TPM & Maintenance",
    description: "Implementation of Total Productive Maintenance methodology to optimize printing machine productivity.",
    fullDescription: "Optimization project for the BOBST Martin DRO1628 flexographic printing and die cutting machine using TPM methodology. Conducted Pareto analysis of production losses, identified critical subsystems, and developed improvement proposals for feeder and reception units to maximize Overall Equipment Effectiveness (OEE).",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    technologies: ["TPM", "OEE Analysis", "Pareto Analysis", "Root Cause Analysis"],
    github: "#",
    demo: "#"
  },
  {
    id: "kpi-dashboard",
    title: "Maintenance KPI Dashboard System",
    category: "Data Analytics",
    description: "Interactive dashboard for real-time monitoring of maintenance performance indicators.",
    fullDescription: "Developed a comprehensive KPI dashboard system for tracking maintenance metrics including MTBF, MTTR, availability, and maintenance costs. Features real-time data visualization, automated reporting, and predictive analytics for maintenance scheduling.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    technologies: ["Power BI", "SQL", "Python", "Excel VBA"],
    github: "#",
    demo: "#"
  },
  {
    id: "supply-chain",
    title: "Supply Chain Analytics Dashboard",
    category: "Supply Chain",
    description: "End-to-end supply chain visualization and optimization platform.",
    fullDescription: "Built an analytics dashboard for supply chain optimization featuring inventory management, demand forecasting, and logistics flow visualization. Integrated multiple data sources to provide actionable insights for inventory reduction and service level improvement.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    technologies: ["Tableau", "Python", "SAP", "Excel"],
    github: "#",
    demo: "#"
  }
];

const CERTIFICATES_DATA: Certificate[] = [
  {
    id: "cert1",
    title: "Lean Six Sigma Green Belt",
    issuer: "ASQ",
    date: "2024",
    image: "https://images.unsplash.com/photo-1589330694653-1a6fcda1d2c5?auto=format&fit=crop&w=800&q=80",
    category: "Lean Manufacturing"
  },
  {
    id: "cert2",
    title: "Supply Chain Management",
    issuer: "MITx",
    date: "2024",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    category: "Supply Chain"
  },
  {
    id: "cert3",
    title: "Python for Data Science",
    issuer: "IBM",
    date: "2023",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    category: "Data Science"
  },
  {
    id: "cert4",
    title: "Total Productive Maintenance",
    issuer: "JIPM",
    date: "2023",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    category: "Maintenance"
  },
  {
    id: "cert5",
    title: "Power BI Data Analyst",
    issuer: "Microsoft",
    date: "2024",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    category: "Analytics"
  },
  {
    id: "cert6",
    title: "SAP ERP Fundamentals",
    issuer: "SAP",
    date: "2023",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    category: "ERP"
  }
];

// --- Components ---

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-900/80 backdrop-blur-lg border-b border-white/10 py-4 shadow-lg"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.a
          href="#"
          className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent tracking-tighter"
          whileHover={{ scale: 1.05 }}
        >
          Rida<span className="text-white">.dev</span>
        </motion.a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-400 transition-all group-hover:w-full" />
            </a>
          ))}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-medium text-white hover:bg-white/20 transition-all"
          >
            Contact Me
          </motion.a>
        </div>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-lg font-medium text-slate-300 hover:text-white py-2 border-b border-white/5"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-slate-950">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-[128px] animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-2 lg:order-1"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-emerald-400 text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for opportunities
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
            Rida <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Alhili</span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-slate-300 font-light mb-6">
            Industrial & Supply Chain Engineer
          </h2>

          <p className="text-lg text-slate-400 leading-relaxed mb-8 max-w-xl">
            Industrial Engineering student specializing in supply chain optimization, 
            lean manufacturing and maintenance engineering.
          </p>

          <p className="text-slate-500 mb-10 max-w-lg">
            I design data-driven solutions to improve industrial performance, optimize 
            logistics flows and increase equipment productivity through modern industrial 
            engineering methods.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all flex items-center gap-2"
            >
              View Projects <ArrowRight size={18} />
            </motion.a>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-all flex items-center gap-2 backdrop-blur-sm"
            >
              <Download size={18} /> Download CV
            </motion.button>
            
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-all flex items-center gap-2 backdrop-blur-sm"
            >
              <Mail size={18} /> Contact
            </motion.a>
          </div>

          <div className="flex gap-4">
            {[Github, Linkedin, Mail].map((Icon, index) => (
              <motion.a
                key={index}
                href="#"
                whileHover={{ y: -5, scale: 1.1 }}
                className="p-3 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full blur-2xl opacity-20 animate-pulse" />
            
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-72 h-72 md:w-96 md:h-96 rounded-full p-1 bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-3xl border border-white/10 shadow-2xl"
            >
              <div className="w-full h-full rounded-full bg-slate-900 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Rida Alhili"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-4 -right-4 bg-slate-800/90 backdrop-blur-md border border-white/10 px-6 py-3 rounded-2xl shadow-xl flex items-center gap-3"
              >
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Briefcase className="text-blue-400" size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Experience</p>
                  <p className="text-sm font-bold text-white">Student Engineer</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-500 uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="text-slate-500" size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
};

const About: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 bg-slate-950 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-500/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-emerald-500/20 mix-blend-overlay" />
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="About Rida Alhili"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-slate-900/60 backdrop-blur-xl rounded-2xl border border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <Factory className="text-emerald-400" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">ENSA Agadir</h4>
                    <p className="text-slate-400 text-sm">Industrial Engineering</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-blue-500/30 rounded-tl-3xl" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-emerald-500/30 rounded-br-3xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-blue-400 text-sm font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              About Me
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
              Engineering the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Industry</span>
            </h2>

            <div className="space-y-6 text-lg text-slate-300 leading-relaxed">
              <p>
                I am an Industrial Engineering student at ENSA Agadir with a strong interest in supply chain management, industrial performance and maintenance optimization.
              </p>
              
              <p>
                My academic background combines engineering analysis with operational management. I focus on improving industrial systems through lean methodologies, performance indicators and data-driven decision making.
              </p>
              
              <p>
                During my training I worked on projects involving lean manufacturing, TPM implementation and industrial maintenance optimization.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                Lean Manufacturing
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300">
                <div className="w-2 h-2 rounded-full bg-blue-400" />
                Supply Chain
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300">
                <div className="w-2 h-2 rounded-full bg-purple-400" />
                Data Analysis
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SkillsBar: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative py-24 bg-slate-900/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Skills & Expertise</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Combining industrial engineering principles with modern software tools to deliver optimized solutions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-20"
        >
          {SKILL_CATEGORIES.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all cursor-default"
            >
              <div className={`mb-3 ${skill.color}`}>
                <skill.icon size={32} />
              </div>
              <h3 className="text-white font-semibold text-sm md:text-base">{skill.name}</h3>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-center text-slate-400 text-sm uppercase tracking-wider mb-8">Software & Tools</h3>
          
          <div className="relative overflow-hidden py-4 group">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-900/50 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-900/50 to-transparent z-10 pointer-events-none" />
            
            <motion.div
              animate={{ x: [0, -1920] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 30,
                  ease: "linear",
                },
              }}
              className="flex gap-12 w-max hover:[animation-play-state:paused]"
            >
              {[...SOFTWARE_TOOLS, ...SOFTWARE_TOOLS, ...SOFTWARE_TOOLS].map((tool, index) => (
                <motion.div
                  key={`${tool.name}-${index}`}
                  whileHover={{ scale: 1.2, y: -5 }}
                  className="flex flex-col items-center gap-3 px-6 py-4 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all cursor-pointer group"
                >
                  <div className="text-slate-400 group-hover:text-blue-400 transition-colors">
                    {tool.icon}
                  </div>
                  <span className="text-sm font-medium text-slate-300 group-hover:text-white whitespace-nowrap">
                    {tool.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Experience: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="relative py-32 bg-slate-950 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-blue-400 text-sm font-medium mb-6">
            <Briefcase size={16} />
            Work Experience
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Journey</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Hands-on experience in industrial engineering through internships at leading manufacturing and transportation companies.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-blue-500/50 via-emerald-500/50 to-transparent hidden lg:block" />

          <div className="space-y-16">
            {EXPERIENCE_DATA.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="w-full lg:w-5/12">
                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 backdrop-blur-sm transition-all duration-300"
                  >
                    <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${
                      exp.color === "blue" ? "from-blue-500/20" : "from-emerald-500/20"
                    } to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    
                    <div className="relative">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`p-3 rounded-2xl ${
                          exp.color === "blue" ? "bg-blue-500/20" : "bg-emerald-500/20"
                        }`}>
                          <exp.icon className={exp.color === "blue" ? "text-blue-400" : "text-emerald-400"} size={28} />
                        </div>
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                          <Calendar size={14} />
                          {exp.period}
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-2">{exp.role}</h3>
                      <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                        <MapPin size={14} />
                        {exp.company}
                      </div>

                      <p className="text-slate-300 mb-6 leading-relaxed">
                        {exp.description}
                      </p>

                      <ul className="space-y-3">
                        {exp.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-3 text-slate-400 text-sm">
                            <div className={`w-1.5 h-1.5 rounded-full mt-2 ${
                              exp.color === "blue" ? "bg-blue-400" : "bg-emerald-400"
                            }`} />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>

                <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
                    className={`w-4 h-4 rounded-full ${
                      exp.color === "blue" ? "bg-blue-500" : "bg-emerald-500"
                    } border-4 border-slate-950 shadow-lg shadow-${exp.color}-500/50`}
                  />
                </div>

                <div className="hidden lg:block w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ProjectModal: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900 border border-white/10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
        >
          <XIcon size={24} />
        </button>

        <div className="relative h-64 md:h-80 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
          <div className="absolute bottom-6 left-6 md:left-8">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-sm font-medium mb-3">
              {project.category}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">{project.title}</h2>
          </div>
        </div>

        <div className="p-6 md:p-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Project Overview</h3>
                <p className="text-slate-300 leading-relaxed">{project.fullDescription}</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Key Features</h3>
                <ul className="space-y-2">
                  {project.technologies.map((tech, i) => (
                    <li key={i} className="flex items-center gap-2 text-slate-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-white/10 text-slate-300 text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {project.github && (
                  <motion.a
                    href={project.github}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/10 text-white font-medium hover:bg-white/20 transition-colors"
                  >
                    <Github size={20} />
                    View Code
                  </motion.a>
                )}
                {project.demo && (
                  <motion.a
                    href={project.demo}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all"
                  >
                    <ExternalLink size={20} />
                    Live Demo
                  </motion.a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-32 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-emerald-400 text-sm font-medium mb-6">
            <Code2 size={16} />
            Portfolio
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A collection of industrial engineering projects focusing on optimization, maintenance, and data analytics.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS_DATA.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-500">
                <div className="relative h-64 overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out"
                    whileHover={{ scale: 1.25 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-sm font-medium">
                      {project.category}
                    </span>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ArrowRight size={20} />
                  </motion.div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 rounded-md bg-white/5 text-slate-400 text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 rounded-md bg-white/5 text-slate-400 text-xs">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

// --- PART 4: NEW SECTIONS ---

/**
 * Certificate Modal Component
 */
const CertificateModal: React.FC<{ certificate: Certificate; onClose: () => void }> = ({ certificate, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative max-w-4xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
        >
          <XIcon size={24} />
        </button>

        <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-slate-900">
          <motion.img
            src={certificate.image}
            alt={certificate.title}
            className="w-full h-auto max-h-[80vh] object-contain"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          />
          
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-sm font-medium mb-2">
              {certificate.category}
            </span>
            <h3 className="text-2xl font-bold text-white mb-1">{certificate.title}</h3>
            <p className="text-slate-300">{certificate.issuer} • {certificate.date}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/**
 * Certificates Gallery Section
 */
const Certificates: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="relative py-32 bg-slate-900/30 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-purple-400 text-sm font-medium mb-6">
            <Award size={16} />
            Certifications
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Certifications</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Continuous learning and professional development in industrial engineering and data analytics.
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CERTIFICATES_DATA.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedCertificate(cert)}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-500">
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden">
                  <motion.img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out"
                    whileHover={{ scale: 1.25 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  {/* Hover Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <div className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white">
                      <ExternalLink size={24} />
                    </div>
                  </motion.div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-xs font-medium">
                      {cert.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-400 transition-colors line-clamp-1">
                    {cert.title}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span>{cert.issuer}</span>
                    <span className="px-2 py-1 rounded-md bg-white/5">{cert.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedCertificate && (
          <CertificateModal
            certificate={selectedCertificate}
            onClose={() => setSelectedCertificate(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

/**
 * Contact Section Component
 */
const Contact: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactLinks = [
    {
      name: "Email",
      value: "rida.alhili@email.com",
      icon: Mail,
      href: "mailto:rida.alhili@email.com",
      color: "from-blue-500 to-blue-600",
      description: "Send me an email"
    },
    {
      name: "LinkedIn",
      value: "linkedin.com/in/ridaalhili",
      icon: Linkedin,
      href: "#",
      color: "from-blue-600 to-indigo-600",
      description: "Connect professionally"
    },
    {
      name: "GitHub",
      value: "github.com/ridaalhili",
      icon: Github,
      href: "#",
      color: "from-slate-600 to-slate-700",
      description: "View my repositories"
    }
  ];

  return (
    <section id="contact" className="relative py-32 bg-slate-950 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-emerald-400 text-sm font-medium mb-6">
            <Send size={16} />
            Get In Touch
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Let's Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Together</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-12">
            I am interested in opportunities in supply chain management, industrial engineering and operational optimization.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {contactLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden"
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${link.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              <div className="relative">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${link.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <link.icon className="text-white" size={28} />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {link.name}
                </h3>
                <p className="text-slate-400 text-sm mb-4">{link.value}</p>
                <p className="text-slate-500 text-sm">{link.description}</p>
                
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-slate-400 group-hover:text-white transition-colors">
                  Get in touch <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

/**
 * Footer Component
 */
const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-12 bg-slate-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <a href="#" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              Rida.dev
            </a>
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} Rida Alhili. All rights reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {[Github, Linkedin, Mail].map((Icon, index) => (
              <motion.a
                key={index}
                href="#"
                whileHover={{ y: -3, scale: 1.1 }}
                className="p-3 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>

          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all text-sm"
          >
            Back to top <ChevronUp size={16} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

/**
 * Main Page Component
 */
export default function Portfolio() {
  return (
    <div className="bg-slate-950 min-h-screen text-slate-200 selection:bg-emerald-500/30 selection:text-emerald-200">
      <Head>
        <title>Rida Alhili | Industrial Engineer</title>
        <meta name="description" content="Portfolio of Rida Alhili, Industrial & Supply Chain Engineer" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <SkillsBar />
        <Experience />
        <Projects />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}