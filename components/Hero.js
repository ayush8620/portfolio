"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaDownload, FaArrowRight, FaGithub, FaLinkedin } from "react-icons/fa";

// Floating particles
function FloatingParticles() {
  const particles = [
    { size: 4, x: "10%", y: "20%", duration: 6, delay: 0 },
    { size: 3, x: "85%", y: "15%", duration: 8, delay: 1 },
    { size: 5, x: "70%", y: "70%", duration: 7, delay: 0.5 },
    { size: 3, x: "20%", y: "75%", duration: 9, delay: 2 },
    { size: 4, x: "50%", y: "10%", duration: 6.5, delay: 1.5 },
    { size: 2, x: "90%", y: "50%", duration: 7.5, delay: 0.8 },
    { size: 3, x: "30%", y: "45%", duration: 8, delay: 2.5 },
    { size: 2, x: "65%", y: "85%", duration: 6, delay: 1.2 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-[var(--accent-primary)]"
          style={{
            width: p.size,
            height: p.size,
            left: p.x,
            top: p.y,
            opacity: 0.2,
          }}
          animate={{
            y: [0, -30, 0, 20, 0],
            x: [0, 15, -10, 5, 0],
            opacity: [0.15, 0.35, 0.2, 0.3, 0.15],
            scale: [1, 1.3, 0.9, 1.1, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// Container & item variants for stagger
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="min-h-[100vh] flex flex-col items-center justify-center relative px-[5%] overflow-hidden pt-[100px] pb-[40px]"
    >
      {/* Animated gradient orbs */}
      <motion.div
        className="absolute top-[25%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[65vw] h-[65vw] max-w-[800px] max-h-[800px] rounded-full z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(139,92,246,0.1) 40%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.08, 1, 0.95, 1],
          opacity: [0.6, 0.85, 0.7, 0.9, 0.6],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[60%] left-[30%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.1) 0%, rgba(59,130,246,0.05) 50%, transparent 70%)",
        }}
        animate={{
          scale: [1, 0.95, 1.05, 1],
          opacity: [0.4, 0.6, 0.5, 0.4],
        }}
        transition={{
          duration: 10,
          delay: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating particles */}
      <FloatingParticles />

      {/* Main content */}
      <motion.div
        className="relative z-10 max-w-[800px] text-center flex flex-col items-center"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Profile Image with rotating gradient border */}
        <motion.div variants={fadeUpVariant} className="mb-8">
          <div className="relative group">
            {/* Rotating gradient ring */}
            <div
              className="absolute -inset-[3px] rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-500 blur-[1px]"
              style={{
                background:
                  "conic-gradient(from 0deg, #3b82f6, #8b5cf6, #ec4899, #3b82f6)",
                animation: "spin 4s linear infinite",
              }}
            />
            {/* Inner glow */}
            <div className="absolute -inset-[6px] rounded-full opacity-0 group-hover:opacity-40 transition-opacity duration-500 blur-md bg-[image:var(--accent-gradient)]" />

            {/* Image container */}
            <div className="relative w-[160px] h-[160px] md:w-[200px] md:h-[200px] rounded-full overflow-hidden border-[3px] border-[var(--bg-color)] z-[1]">
              <img
                src="/profile.png"
                alt="Ayush Yadav"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          </div>
        </motion.div>

        {/* Greeting */}
        <motion.p
          variants={fadeUpVariant}
          className="text-[0.95rem] md:text-[1.05rem] text-[var(--text-secondary)] mb-2 font-[600] tracking-[0.2em] uppercase"
        >
          Hi, I am
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={fadeUpVariant}
          className="text-[clamp(2.5rem,7.5vw,4.75rem)] font-[800] leading-[1.1] mb-3 tracking-tight flex flex-wrap items-center justify-center gap-x-[0.28em]"
        >
          <span className="text-[var(--text-primary)]">Ayush</span>
          <span className="text-gradient">Yadav</span>
        </motion.h1>

        {/* Role */}
        <motion.h2
          variants={fadeUpVariant}
          className="text-[clamp(1.25rem,3.5vw,2rem)] font-[700] mb-5 text-[var(--accent-text)]"
        >
          Full Stack Developer
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={fadeUpVariant}
          className="text-[1.02rem] md:text-[1.1rem] text-[var(--text-secondary)] leading-[1.7] mb-9 max-w-[660px] mx-auto"
        >
          Learned the web by trying to break it first — spending time in
          cybersecurity and red-teaming probing OWASP flaws, traffic, and auth
          flows. That mindset followed me into full-stack engineering: building
          systems that stay solid under pressure, from DevAI and PathSync
          Learning in Prayagraj to 21 merged open-source patches in Wikimedia.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUpVariant}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          {/* Primary CTA */}
          <motion.a
            href="#projects"
            className="relative flex items-center justify-center gap-2.5 py-3.5 px-8 rounded-full font-[600] text-[0.95rem] text-white cursor-pointer overflow-hidden group shadow-md"
            style={{ background: "var(--accent-gradient)" }}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="relative z-[1] flex items-center gap-2.5">
              View Projects
              <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </motion.a>

          {/* Secondary CTA */}
          <motion.a
            href="https://drive.google.com/file/d/1PvFTaEKRuJAiC7oCimgvWrY7q727AOeo/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center justify-center gap-2.5 py-3.5 px-8 rounded-full font-[600] text-[0.95rem] text-[var(--text-primary)] border border-[var(--border-color)] bg-[var(--bg-surface)] cursor-pointer overflow-hidden group hover:border-[var(--accent-primary)] transition-colors"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="relative z-[1] flex items-center gap-2.5">
              Resume
              <FaDownload className="text-sm transition-transform duration-300 group-hover:translate-y-[2px]" />
            </span>
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={fadeUpVariant}
          className="mt-7 flex items-center justify-center gap-3"
        >
          <a
            href="https://github.com/ayush8620"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] transition-colors"
          >
            <FaGithub className="w-4 h-4" />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/ayush-yadav-6a0525320/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] transition-colors"
          >
            <FaLinkedin className="w-4 h-4" />
            LinkedIn
          </a>
        </motion.div>


      </motion.div>

      {/* CSS for rotating border */}
      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </section>
  );
}
