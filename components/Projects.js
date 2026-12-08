"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Layers, Smartphone, Sparkles, UserCheck } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "DevAI",
    featured: true,
    problemAndBuilt:
      "Multi-LLM apps hit rate limits and fragmented SDKs; built a unified OpenAI-compatible gateway and Next.js dashboard with BYOK key rotation, failover, SSE streaming, Redis caching, and usage analytics.",
    role: "Sole Author & Full Stack Developer",
    techStack: [
      "Next.js",
      "TypeScript",
      "Hono",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Tailwind CSS",
      "REST APIs",
    ],
    screenshot: "/projects/devai-og.png",
    screenshotAlt: "DevAI Gateway — OpenAI-compatible multi-provider AI gateway and dashboard",
    imageMode: "cover",
    liveUrl: "https://devai-dashboard-six.vercel.app",
    codeUrl: "https://github.com/ayush8620/DevAI",
    codeLabel: "Code",
  },
  {
    title: "IssueBuddy",
    featured: false,
    problemAndBuilt:
      "Beginners spend hours hunting for solvable open-source issues; built a web app and CLI that fetches live GitHub issues and uses Google Gemma 4 via the Gemini API to rank fits and generate a PR plan.",
    role: "Collaborator & Contributor (Hack Day 2 team project; maintained repo)",
    techStack: [
      "JavaScript",
      "HTML/CSS",
      "Vercel Functions",
      "Gemini API (Gemma 4)",
      "GitHub REST API",
    ],
    screenshot: "/projects/issuebuddy.png",
    screenshotAlt: "IssueBuddy — Find your first open-source PR in 60 seconds",
    imageMode: "cover",
    liveUrl: null,
    codeUrl: "https://github.com/ayush8620/issuebuddy",
    codeLabel: "Code",
  },
  {
    title: "PathSync Learning",
    featured: false,
    problemAndBuilt:
      "Engineering students lack structured, verified proof of readiness; co-built a 3-product platform covering Student role roadmaps with in-browser Dry Run & CRI, Campus clash-free timetables, and Recruiter opt-in talent pools.",
    role: "Co-Founder & Technical Lead (core infrastructure & developer pipelines)",
    techStack: ["Next.js", "React", "Tailwind CSS", "REST APIs", "Vercel"],
    screenshot: "/projects/pathsync.jpg",
    screenshotAlt: "PathSync Learning — Career roadmaps, visual DSA, and CRI platform",
    imageMode: "cover",
    liveUrl: "https://pathsynclearning.com",
    codeUrl: null,
    codeLabel: null,
  },
  {
    title: "Vynco",
    featured: false,
    problemAndBuilt:
      "Mobile networking needed instant browser onboarding before app install; built mobile-first QR business card flows with Firebase Auth OTP verification, public profile previews, and real-time Cloud Firestore connections.",
    role: "Frontend & UI Contributor (collaborator on team repo)",
    techStack: [
      "Next.js",
      "React",
      "Firebase Auth",
      "Cloud Firestore",
      "Tailwind CSS",
      "Framer Motion",
    ],
    screenshot: "/vynco-preview.png",
    screenshotAlt: "Vynco — QR-based digital business card and networking platform",
    imageMode: "contain",
    liveUrl: null,
    codeUrl: "https://github.com/Adarsh240-feb/Vynco",
    codeLabel: "Team Repo",
    extraUrl: "https://play.google.com/store/apps/details?id=com.vynco.app",
    extraLabel: "Android App",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function ProjectCard({ project }) {
  return (
    <motion.article
      variants={cardVariants}
      className={`glass rounded-2xl overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-1 border ${
        project.featured
          ? "border-blue-500/40 dark:border-blue-400/40 shadow-[0_12px_36px_rgba(37,99,235,0.12)]"
          : "border-[var(--border-color)] hover:border-blue-500/30"
      }`}
    >
      {/* Screenshot */}
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-color)] ${
          project.imageMode === "contain"
            ? "bg-[#11131d] flex items-center justify-center p-2"
            : "bg-slate-900"
        }`}
      >
        <img
          src={project.screenshot}
          alt={project.screenshotAlt}
          className={
            project.imageMode === "contain"
              ? "w-full h-full object-contain"
              : "w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
          }
          loading="lazy"
        />
        {project.featured && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-600 text-white shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            Featured
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <div className="mb-3">
          <h3 className="text-xl font-bold text-[var(--text-primary)] tracking-tight">
            {project.title}
          </h3>
          <p className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--accent-text)] leading-snug">
            <UserCheck className="w-3.5 h-3.5 mt-0.5 shrink-0" />
            <span>{project.role}</span>
          </p>
        </div>

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5 line-clamp-4">
          {project.problemAndBuilt}
        </p>

        {/* Tech stack tags — WCAG AA compliant in light and dark mode */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-800 border border-slate-200 dark:bg-slate-800/90 dark:text-slate-100 dark:border-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons pinned to bottom */}
        <div className="mt-auto pt-4 border-t border-[var(--border-color)] flex flex-wrap gap-2.5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live
            </a>
          )}

          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--accent-primary)] transition-colors"
            >
              <FaGithub className="w-3.5 h-3.5" />
              {project.codeLabel || "Code"}
            </a>
          )}

          {project.extraUrl && (
            <a
              href={project.extraUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--accent-primary)] transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5" />
              {project.extraLabel}
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-20 md:py-28 px-[5%] overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto relative z-[1]">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--glass-bg)] text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent-text)] mb-4">
            <Layers className="w-3.5 h-3.5" />
            Projects
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            <span className="text-gradient">Selected Work</span>
          </h2>

          <p className="mt-4 text-[var(--text-secondary)] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Full-stack applications, developer tools, and team projects with verified live deployments and source repositories.
          </p>
        </motion.div>

        {/* Responsive 2x2 grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
