"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Server, Wrench, Shield, Radar } from "lucide-react";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiFirebase,
  SiGit,
  SiGithub,
  SiVercel,
  SiOwasp,
  SiBurpsuite,
  SiWireshark,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";

const skillCategories = [
  {
    title: "Frontend & UI",
    subtitle: "Core stack",
    icon: Code2,
    skills: [
      { name: "Next.js", Logo: SiNextdotjs, colorClass: "text-slate-900 dark:text-white" },
      { name: "React", Logo: SiReact, colorClass: "text-sky-600 dark:text-sky-400" },
      { name: "TypeScript", Logo: SiTypescript, colorClass: "text-blue-600 dark:text-blue-400" },
      { name: "JavaScript", Logo: SiJavascript, colorClass: "text-amber-600 dark:text-yellow-400" },
      { name: "Tailwind CSS", Logo: SiTailwindcss, colorClass: "text-cyan-600 dark:text-cyan-400" },
    ],
  },
  {
    title: "Backend & Data",
    subtitle: "Core stack",
    icon: Server,
    skills: [
      { name: "Node.js", Logo: SiNodedotjs, colorClass: "text-green-700 dark:text-green-400" },
      { name: "Express", Logo: SiExpress, colorClass: "text-slate-900 dark:text-white" },
      { name: "PostgreSQL", Logo: SiPostgresql, colorClass: "text-blue-700 dark:text-blue-400" },
      { name: "Firebase / Firestore", Logo: SiFirebase, colorClass: "text-amber-600 dark:text-amber-400" },
      { name: "REST APIs", Logo: TbApi, colorClass: "text-indigo-600 dark:text-indigo-400" },
    ],
  },
  {
    title: "Tooling & Deployment",
    subtitle: "Core stack",
    icon: Wrench,
    skills: [
      { name: "Git", Logo: SiGit, colorClass: "text-orange-600 dark:text-orange-400" },
      { name: "GitHub", Logo: SiGithub, colorClass: "text-slate-900 dark:text-white" },
      { name: "Vercel", Logo: SiVercel, colorClass: "text-slate-900 dark:text-white" },
    ],
  },
  {
    title: "Cybersecurity",
    subtitle: "Secondary interest",
    icon: Shield,
    skills: [
      { name: "OWASP", Logo: SiOwasp, colorClass: "text-slate-800 dark:text-slate-100" },
      { name: "Burp Suite", Logo: SiBurpsuite, colorClass: "text-orange-600 dark:text-orange-400" },
      { name: "Nmap", Logo: Radar, colorClass: "text-teal-700 dark:text-teal-400" },
      { name: "Wireshark", Logo: SiWireshark, colorClass: "text-sky-700 dark:text-sky-400" },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Skills() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-20 md:py-28 px-[5%] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--glass-bg)] text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent-text)] mb-4">
            <Code2 className="w-3.5 h-3.5" />
            Tech Stack
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            <span className="text-gradient">Skills</span>
          </h2>
          <p className="mt-4 text-[var(--text-secondary)] text-base md:text-lg max-w-xl mx-auto">
            Technologies used across my projects, plus security tools I study and practice with.
          </p>
        </motion.div>

        {/* Skill Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                className="glass p-6 rounded-2xl border border-[var(--border-color)] hover:border-blue-500/30 transition-all duration-300 flex flex-col h-full"
              >
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-[var(--accent-text)]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)] tracking-tight">
                      {category.title}
                    </h3>
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700">
                    {category.subtitle}
                  </span>
                </div>

                <div className="flex flex-wrap gap-3.5">
                  {category.skills.map(({ name, Logo, colorClass }) => (
                    <div
                      key={name}
                      tabIndex={0}
                      title={name}
                      aria-label={name}
                      className="group/icon relative w-14 h-14 rounded-xl flex items-center justify-center bg-slate-100 border border-slate-200 dark:bg-slate-800/90 dark:border-slate-700 hover:border-[var(--accent-primary)] hover:-translate-y-1 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                    >
                      <Logo className={`w-7 h-7 ${colorClass}`} aria-hidden="true" />
                      <span className="sr-only">{name}</span>
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-150 group-hover/icon:opacity-100 group-focus-visible/icon:opacity-100 dark:bg-slate-100 dark:text-slate-900 z-20"
                      >
                        {name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
