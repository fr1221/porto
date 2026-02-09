"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { 
  Github, 
  Linkedin, 
  Instagram, 
  ExternalLink, 
  ArrowRight,
  Terminal,
  Cpu,
  Globe,
  Code2,
} from "lucide-react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";

import portfolioData from "@/data/portfolio.json";

const navItems = [
  { id: "about", label: "ABOUT" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "research", label: "RESEARCH" },
  { id: "creative", label: "CREATIVE" },
  { id: "projects", label: "PROJECTS" },
];

const { experiences, research, projects, creative } = portfolioData;


function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const spotlightX = useSpring(useMotionValue(0));
  const spotlightY = useSpring(useMotionValue(0));

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = e.clientX - rect.left;
    const mouseYPos = e.clientY - rect.top;
    
    const xPct = mouseXPos / width - 0.5;
    const yPct = mouseYPos / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
    
    spotlightX.set(mouseXPos);
    spotlightY.set(mouseYPos);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="perspective-1000"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative grid grid-cols-8 gap-4 p-4 rounded-xl transition-all glass hover:border-accent/40 lg:hover:shadow-[0_0_30px_-10px_rgba(45,212,191,0.2)] overflow-hidden"
      >
        <motion.div 
          className="pointer-events-none absolute -inset-px z-30 rounded-xl transition duration-300 opacity-0 group-hover:opacity-100"
          style={{
            background: useTransform(
              [spotlightX, spotlightY],
              ([sx, sy]) => `radial-gradient(600px at ${sx}px ${sy}px, rgba(45, 212, 191, 0.1), transparent 80%)`
            )
          }}
        />

        <div className="z-10 col-span-8 sm:col-span-3">
          <div className="relative overflow-hidden rounded-lg aspect-video">
            <Image 
              src={project.image} 
              alt={project.name} 
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
        <div className="z-10 col-span-8 sm:col-span-5 flex flex-col justify-center">
          <h4 className="font-semibold leading-snug text-heading text-lg group-hover:text-accent transition-colors">
            <a className="inline-flex items-baseline font-semibold leading-tight focus-visible:text-accent group/link" href={project.link}>
              <span className="flex items-center gap-2">
                {project.name}
                <ExternalLink className="w-4 h-4 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1" />
              </span>
            </a>
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-foreground/80">
            {project.description}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t} className="flex items-center rounded-full bg-accent-dim px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-accent border border-accent/10">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("about");

  const iconMap = {
    github: Github,
    linkedin: Linkedin,
    instagram: Instagram,
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
      <div className="lg:flex lg:justify-between lg:gap-8">
        {/* Left Column (Sticky on Desktop) */}
        <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl font-extrabold tracking-tight text-heading sm:text-5xl lg:text-6xl bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
              <a href="/">{portfolioData.profile.name}</a>
            </h1>
            <h2 className="mt-2 text-lg font-semibold tracking-tight text-accent sm:text-xl lg:text-2xl">
              {portfolioData.profile.title}
            </h2>
            <p className="mt-4 max-w-xs leading-relaxed text-foreground/90 text-sm sm:text-base">
              Membangun pengalaman digital yang berkelas dengan fokus pada performa, estetika, dan aksesibilitas.
            </p>

            <nav className="hidden lg:block mt-16">
              <ul className="w-max space-y-2">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="group flex items-center py-2"
                    >
                      <span
                        className={`mr-4 h-[2px] transition-all duration-300 group-hover:w-16 group-hover:bg-accent ${
                          activeSection === item.id
                            ? "w-16 bg-accent"
                            : "w-8 bg-slate-700"
                        }`}
                      />
                      <span
                        className={`text-xs font-bold uppercase tracking-widest transition-all duration-300 group-hover:text-accent group-hover:translate-x-2 ${
                          activeSection === item.id
                            ? "text-accent"
                            : "text-slate-500"
                        }`}
                      >
                        {item.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          <motion.ul 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex items-center gap-6 lg:pb-0"
          >
            {portfolioData.profile.socials.map((social, i) => {
              const Icon = iconMap[social.platform];
              return (
                <li key={i}>
                  <a href={social.url} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-accent transition-all hover:scale-110 block p-1">
                    {Icon && <Icon size={22} className="sm:w-6 sm:h-6" />}
                  </a>
                </li>
              );
            })}
          </motion.ul>
        </header>

        {/* Right Column (Content) */}
        <main className="lg:w-1/2 lg:py-24 space-y-24 md:space-y-32">
          <section id="about" className="scroll-mt-24 lg:scroll-mt-48">
            <h3 className="lg:hidden text-xs font-bold uppercase tracking-widest text-accent mb-6 sticky top-0 z-20 bg-background/80 backdrop-blur py-4 -mx-6 px-6">
              About
            </h3>
            <div className="space-y-6 text-foreground/85 leading-relaxed text-sm sm:text-base">
              {portfolioData.about.bio.map((para, i) => (
                <p key={i} dangerouslySetInnerHTML={{ __html: para }} />
              ))}
            </div>
          </section>

          <section id="experience" className="scroll-mt-24">
            <h3 className="lg:hidden text-xs font-bold uppercase tracking-widest text-accent mb-6 sticky top-0 z-20 bg-background/80 backdrop-blur py-4 -mx-6 px-6">
              Experience
            </h3>
            <div className="space-y-12 sm:space-y-16">
              {experiences.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100"
                >
                  <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-xl transition lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/20 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.05)]" />
                  <header className="z-10 mb-2 mt-1 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-500 sm:col-span-2">
                    {exp.period}
                  </header>
                  <div className="z-10 sm:col-span-6">
                    <h4 className="font-semibold leading-snug text-heading group-hover:text-accent transition-colors text-base sm:text-lg">
                      {exp.link ? (
                        <a 
                          href={exp.link} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center gap-2 outline-none"
                        >
                          <span className="absolute -inset-x-4 -inset-y-4 z-20 hidden rounded-xl lg:-inset-x-6 lg:block" />
                          {exp.role} · {exp.company}
                          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                        </a>
                      ) : (
                        <div className="flex items-center gap-2">
                          {exp.role} · {exp.company}
                        </div>
                      )}
                    </h4>
                    {exp.description && (
                      <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                        {exp.description}
                      </p>
                    )}
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <li key={t} className="text-[9px] sm:text-[10px] font-bold text-accent px-2.5 py-1 bg-accent/5 border border-accent/10 rounded-full">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section id="research" className="scroll-mt-24">
            <h3 className="lg:hidden text-xs font-bold uppercase tracking-widest text-accent mb-6 sticky top-0 z-20 bg-background/80 backdrop-blur py-4 -mx-6 px-6">
              Research
            </h3>
            <div className="space-y-12">
              {research.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative block p-4 rounded-xl border border-slate-800/50 glass hover:border-accent/30 transition-all"
                >
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-bold text-accent tracking-widest uppercase">{item.year} · {item.publisher}</span>
                    <h4 className="text-heading font-semibold text-lg group-hover:text-accent transition-colors flex items-center gap-2">
                      <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      <a href={item.link} target="_blank" rel="noreferrer">
                        {item.title}
                      </a>
                    </h4>
                    <p className="text-sm text-foreground/70 leading-relaxed italic">
                      &quot;{item.description}&quot;
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section id="creative" className="scroll-mt-24">
            <h3 className="lg:hidden text-xs font-bold uppercase tracking-widest text-accent mb-6 sticky top-0 z-20 bg-background/80 backdrop-blur py-4 -mx-6 px-6">
              Creative
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {creative?.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-6 rounded-xl border border-slate-800/60 glass group hover:bg-accent/5 transition-all"
                >
                  <div className="flex flex-col h-full">
                    <span className="text-[10px] font-bold text-accent tracking-tighter uppercase mb-2">{item.category}</span>
                    <h4 className="text-heading font-bold text-base mb-2 group-hover:text-accent transition-colors">{item.title}</h4>
                    <p className="text-sm text-foreground/60 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section id="projects" className="scroll-mt-24">
            <h3 className="lg:hidden text-xs font-bold uppercase tracking-widest text-accent mb-6 sticky top-0 z-20 bg-background/80 backdrop-blur py-4 -mx-6 px-6">
              Projects
            </h3>
            <div className="space-y-12 sm:space-y-16">
              {projects.map((project, idx) => (
                <ProjectCard key={idx} project={project} index={idx} />
              ))}
            </div>
          </section>

          <footer className="pt-24 pb-12 sm:pt-32 sm:pb-24 text-center lg:text-left">
            <p className="text-[10px] sm:text-xs text-slate-600 font-medium tracking-wide leading-relaxed">
              DESIGNED & DEVELOPED BY <span className="text-accent underline decoration-accent/20 underline-offset-4">FAKHRI PRATAMA</span>.
            </p>
          </footer>
        </main>
      </div>
    </div>

  );
}

