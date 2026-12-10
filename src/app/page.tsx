"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  Download,
  Sparkles,
  ArrowRight,
  GraduationCap,
  Award,
  Copy,
  Check,
  FolderOpen,
  ArrowUpRight,
  Star,
  CheckCircle2,
  Terminal,
  Layers,
  Code2,
  ExternalLink,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Redesign Modules
import { usePortfolioTheme } from "@/components/redesign/ThemeContext";
import { PaletteSwitcher } from "@/components/redesign/PaletteSwitcher";
import {
  HaikeiBackground,
  HaikeiWaveDivider,
} from "@/components/redesign/HaikeiBackground";
import { SpotlightCard } from "@/components/redesign/SpotlightCard";
import { TiltCard } from "@/components/redesign/TiltCard";
import { BorderBeam } from "@/components/redesign/BorderBeam";
import { Magnetic } from "@/components/redesign/MagneticButton";
import { FloatingDock } from "@/components/redesign/FloatingDock";
import { TechMarquee } from "@/components/redesign/TechMarquee";
import { InteractiveTerminal } from "@/components/redesign/InteractiveTerminal";
import {
  ProjectModal,
  ProjectData,
} from "@/components/redesign/ProjectModal";
import { SkillsMatrix } from "@/components/redesign/SkillsMatrix";
import { TextMorph } from "@/components/redesign/MotionText";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

// Priority 1.1 — Exactly 3 verified projects from resume
const VERIFIED_PROJECTS: ProjectData[] = [
  {
    id: "dsa-tracker",
    title: "DSA Tracker",
    subtitle: "Full-Stack Problem Practice Platform",
    category: "Full-Stack Web",
    image: "/projects/dsa-tracker/dsa-dashboard.png",
    description:
      "Architected 35 RESTful API endpoints across 10 Spring Boot controllers and 8 normalized PostgreSQL tables backing a React + TypeScript SPA with stateless auth, rate limiting, and spaced-repetition.",
    overview:
      "Full-stack problem practice platform with React (Vite + TypeScript) and Spring Boot with PostgreSQL. Engineered 35 REST API endpoints, stateless security with JJWT and Google OAuth 2.0, token blacklist revocation, bucket-based rate limiting, N+1 query elimination with @BatchSize, automated timestamp auditing, and a priority-sorted spaced-repetition revisit queue.",
    features: [
      {
        title: "35 REST APIs & Normalized Schemas",
        description:
          "Architected 35 RESTful API endpoints across 10 Spring Boot controllers and 8 normalized PostgreSQL tables (6 core entities and 2 many-to-many join tables for topics and mistake tags).",
      },
      {
        title: "Stateless Auth & Security Hardening",
        description:
          "Spring Security, JJWT (0.12.6), Google OAuth 2.0, BCrypt, in-memory TokenBlacklistService for instant logout revocation, and bucket-based RateLimitingFilter (HSTS, CSP, X-Frame-Options).",
      },
      {
        title: "Hibernate N+1 Query Elimination",
        description:
          "Eliminated N+1 query bottlenecks across nested attempt and mistake-tag collections with @BatchSize(size = 100), multi-column PostgreSQL indexes, and custom JPQL projections with @CreationTimestamp/@UpdateTimestamp.",
      },
      {
        title: "Priority Spaced-Repetition Queue",
        description:
          "Built a priority-sorted spaced-repetition revisit queue, 365-day practice heatmap, and domain mastery tracking to overcome forgetting curves.",
      },
      {
        title: "Friend-Sharing State Machine",
        description:
          "Approval-based friend-sharing workflow (PENDING/ACCEPTED) granting read-only peer access to solutions, complexity logs, and mistake frequency analytics.",
      },
      {
        title: "Blind Interview Practice Mode",
        description:
          "Hides past approaches, solutions, and target complexity to simulate authentic, unassisted technical whiteboard pressure.",
      },
    ],
    metrics: [
      { label: "REST APIs", value: "35 Endpoints" },
      { label: "Controllers", value: "10 Spring Boot" },
      { label: "PostgreSQL", value: "8 Tables" },
      { label: "Security", value: "JJWT + OAuth" },
      { label: "Optimization", value: "@BatchSize=100" },
      { label: "Heatmap", value: "365-Day Practice" },
    ],
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "PostgreSQL",
      "React (Vite)",
      "TypeScript",
      "JWT",
      "Apache Maven",
    ],
    githubUrl: "https://github.com/Dhruv-1309/dsa-tracker",
    screenshots: [
      {
        url: "/projects/dsa-tracker/dsa-dashboard.png",
        title: "Executive Practice Dashboard",
        caption: "Daily algorithmic summary with 184 tracked challenges, 142 optimal solutions, practice outcome distribution, and 2026 habit heatmap.",
        tag: "Dashboard",
      },
      {
        url: "/projects/dsa-tracker/dsa-problem-detail.png",
        title: "Blind Interview Practice Mode",
        caption: "Simulates whiteboard conditions by hiding past approaches and target complexity, paired with a custom revisit scheduling queue.",
        tag: "Practice Mode",
      },
      {
        url: "/projects/dsa-tracker/dsa-topic-map.png",
        title: "Algorithmic Topic & Domain Map",
        caption: "High-level progress metrics across 10 algorithmic categories (DP, Graphs, Sliding Window, Trees, Heaps, and Recursion).",
        tag: "Topic Map",
      },
      {
        url: "/projects/dsa-tracker/dsa-problems-directory.png",
        title: "Filterable Problems Directory",
        caption: "Sortable algorithmic problem registry featuring topic tags, difficulty badges, solve status, and scheduled review dates.",
        tag: "Directory",
      },
      {
        url: "/projects/dsa-tracker/dsa-auth-landing.png",
        title: "Authentication & Onboarding",
        caption: "Secure JWT login, Google OAuth integration, and core architectural feature breakdown for systematic interview prep.",
        tag: "Auth & Landing",
      },
    ],
  },
  {
    id: "cp-tracker",
    title: "Contestory (CodeCountdown)",
    subtitle: "Competitive Programming Contest Tracker",
    category: "Android Application",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=450&fit=crop",
    description:
      "Native Android application in Kotlin using MVVM and Repository Pattern, integrating the CLIST REST API (v4) to synchronize contests across Codeforces, LeetCode, CodeChef, and AtCoder.",
    overview:
      "Developed in Kotlin using MVVM and the Repository Pattern, integrating the CLIST REST API (v4) via Retrofit 2 and Kotlin Coroutines for non-blocking contest synchronization. Features a reactive multi-criteria filtering engine with Material Design 3 chips, and persistent local contest reminders with AlarmManager and NotificationCompat.",
    features: [
      {
        title: "CLIST API v4 & Coroutines Sync",
        description:
          "Integrates CLIST REST API (v4) via Retrofit 2 and Kotlin Coroutines for non-blocking background synchronization across Codeforces, LeetCode, CodeChef, and AtCoder.",
      },
      {
        title: "Reactive Multi-Criteria Filtering",
        description:
          "Scrollable day-selector and multi-choice Material Design 3 platform chips backed by LiveData observers for real-time UI state updates.",
      },
      {
        title: "Persistent AlarmManager Reminders",
        description:
          "Local contest reminders via AlarmManager and NotificationCompat paired with a system BootReceiver to automatically reschedule alerts across device reboots.",
      },
      {
        title: "MVVM & Repository Architecture",
        description:
          "Clean architectural separation with ViewModel, LiveData, and SharedPreferences state persistence for theme and platform preferences.",
      },
    ],
    metrics: [
      { label: "Platforms", value: "4 Major CP Sites" },
      { label: "API Sync", value: "CLIST v4 REST" },
      { label: "Architecture", value: "MVVM + Repo" },
      { label: "Alerts", value: "AlarmManager" },
      { label: "Language", value: "Kotlin" },
      { label: "UI System", value: "Material 3" },
    ],
    techStack: [
      "Kotlin",
      "Android SDK",
      "MVVM",
      "Repository Pattern",
      "Retrofit 2",
      "Kotlin Coroutines",
      "LiveData",
      "Material Design 3",
      "AlarmManager",
    ],
    githubUrl: "https://github.com/Dhruv-1309/Contestory",
  },
  {
    id: "pocketlog",
    title: "PocketLog",
    subtitle: "Privacy-First Personal Finance Platform",
    category: "Full-Stack Web",
    image: "/projects/pocketlog/dashboard-dark.png",
    description:
      "Offline-first personal finance monorepo engineered with exact integer-paise arithmetic, IndexedDB sync queue, client-side AES-256-GCM backups, Z-score anomaly detection, and pg-boss recurring Autopay.",
    overview:
      "Built as a full-stack TypeScript monorepo with React 19, Tailwind CSS, Express 5, Prisma ORM, and PostgreSQL (Neon). Engineered exact integer-paise financial math to eliminate floating-point drift, an IndexedDB offline mutation queue with exponential-backoff replay, client-side AES-256-GCM passphrase-encrypted backups, optional TOTP 2FA with 15-day sessions, statistical Z-score anomaly detection (|Z| > 2), and recurring Autopay scheduling with month-end and leap-year clamping via pg-boss.",
    features: [
      {
        title: "Exact Integer-Paise Accounting",
        description:
          "Performs all monetary arithmetic in integer paise (1 INR = 100 paise) in a shared TypeScript engine, eliminating binary floating-point rounding drift.",
      },
      {
        title: "Offline-First IndexedDB Sync",
        description:
          "Applies optimistic UI mutations locally and queues operations in IndexedDB for sequential /api/v1/sync replay with exponential backoff and rollback.",
      },
      {
        title: "Client-Side AES-256-GCM & 2FA",
        description:
          "Supports browser-only PBKDF2-SHA-256 + AES-256-GCM encrypted JSON backups, optional TOTP 2FA with recovery codes, and 15-day persistent sessions.",
      },
      {
        title: "Z-Score Anomalies & Autopay",
        description:
          "Flags spending outliers above 2 standard deviations (|Z| > 2) and automates recurring monthly Autopay schedules with month-boundary clamping via pg-boss.",
      },
    ],
    metrics: [
      { label: "Precision", value: "Integer Paise" },
      { label: "Offline Sync", value: "IndexedDB Queue" },
      { label: "Encryption", value: "AES-256-GCM" },
      { label: "Anomaly Filter", value: "|Z| > 2 Score" },
      { label: "Database", value: "PostgreSQL" },
      { label: "Auth & 2FA", value: "Firebase + TOTP" },
    ],
    techStack: [
      "TypeScript",
      "React 19",
      "Express 5",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "Chart.js",
      "Firebase Auth",
      "IndexedDB",
      "pg-boss",
      "Zod",
    ],
    githubUrl: "https://github.com/Dhruv-1309/pocketlog",
    liveUrl: "https://digital-spending-tracker.vercel.app/",
    screenshots: [
      {
        url: "/projects/pocketlog/dashboard-dark.png",
        title: "Executive Finance Dashboard (Dark)",
        caption: "Real-time INR net balance, monthly budget goal progress, safe-to-spend pace, weekly activity chart, and recent ledger entries.",
        tag: "Dashboard",
      },
      {
        url: "/projects/pocketlog/transactions.png",
        title: "Filterable Transactions Ledger",
        caption: "Date-grouped transaction history with instant search, income/expense filtering, month selectors, and Autopay badges.",
        tag: "Transactions",
      },
      {
        url: "/projects/pocketlog/analytics.png",
        title: "Analytics & Spend Projections",
        caption: "Month-end projected spend pace, category breakdown donut chart, daily burn metrics, and money runway estimation.",
        tag: "Analytics",
      },
      {
        url: "/projects/pocketlog/autopay.png",
        title: "Recurring Autopay & Timeline",
        caption: "Automated recurring expense and SIP plans with month-end clamping and an upcoming 30-day schedule timeline.",
        tag: "Autopay",
      },
      {
        url: "/projects/pocketlog/dashboard-light.png",
        title: "Adaptive Light Theme Dashboard",
        caption: "Warm parchment light mode paired with high-contrast forest charcoal sidebar and accessible WCAG-checked surfaces.",
        tag: "Light Mode",
      },
      {
        url: "/projects/pocketlog/login.png",
        title: "Zero-Aggregator Privacy Login",
        caption: "Google and email authentication with zero bank credential scraping or SMS access.",
        tag: "Auth",
      },
    ],
  },
];

export default function Portfolio() {
  const { palette } = usePortfolioTheme();
  const shouldReduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState<string>("home");
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  // Track active section for floating dock with throttled rAF
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const sections = ["home", "about", "skills", "projects", "resume", "contact"];
          const scrollPos = window.scrollY + 160;

          // If scrolled near document bottom, activate contact
          if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
            setActiveSection("contact");
            ticking = false;
            return;
          }

          for (const section of sections) {
            const el = document.getElementById(section);
            if (el) {
              const top = el.offsetTop;
              const height = el.offsetHeight;
              if (scrollPos >= top && scrollPos < top + height) {
                setActiveSection(section);
                break;
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("dhruvb324@gmail.com");
    setCopiedEmail(true);
    if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    copyTimeoutRef.current = setTimeout(() => setCopiedEmail(false), 2000);
  };

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      className="min-h-screen text-slate-100 transition-colors duration-500 relative selection:bg-white/20"
      style={{ backgroundColor: palette.bgDark }}
    >
      {/* Haikei Background */}
      <HaikeiBackground />

      {/* Top Glass Header */}
      <header
        className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl border-b transition-all duration-300"
        style={{
          backgroundColor: "rgba(8, 12, 22, 0.8)",
          borderColor: palette.borderDark,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo / Brand */}
          <div className="flex items-center gap-3">
            <Magnetic strength={0.12}>
              <a
                href="#home"
                className="flex items-center gap-2 group cursor-pointer"
                aria-label="Home - Dhruv B Portfolio"
              >
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.08 }}
                  transition={{ duration: 0.4 }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs tracking-wider shadow-lg border"
                  style={{
                    backgroundColor: `${palette.primary}20`,
                    borderColor: palette.borderDark,
                    color: palette.accent,
                  }}
                >
                  DB
                </motion.div>
                <div>
                  <span className="font-bold text-sm tracking-tight text-white group-hover:text-slate-200 transition-colors">
                    Dhruv B
                  </span>
                  <span className="block text-xs text-slate-400 font-mono">
                    Backend & Full-Stack · Android Dev
                  </span>
                </div>
              </a>
            </Magnetic>
          </div>

          {/* Quick Action Badges */}
          <div className="flex items-center gap-3">
            {/* Status Beacon with animated pulse */}
            <motion.div
              whileHover={{ scale: 1.04 }}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium backdrop-blur-md cursor-default"
              style={{
                backgroundColor: "rgba(255,255,255,0.03)",
                borderColor: palette.borderDark,
              }}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: palette.accent }}
                />
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ backgroundColor: palette.accent }}
                />
              </span>
              <span className="text-slate-300 text-xs">
                Open for SDE Internships
              </span>
            </motion.div>

            {/* Realtime Colors Theme Switcher */}
            <PaletteSwitcher />

            {/* Resume Button in Header */}
            <Magnetic strength={0.18}>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="rounded-full text-xs font-medium px-3.5 py-1.5 text-slate-200 border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 hover:text-white transition-all shadow-sm"
              >
                <motion.a
                  href="/Resume.pdf?v=2"
                  download="Dhruv_B_Resume.pdf"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Download className="w-3.5 h-3.5 mr-1.5" />
                  Resume (PDF)
                </motion.a>
              </Button>
            </Magnetic>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 pt-20">
        {/* HERO SECTION with Motion Primitives Text Roll and Integrated Tech Ribbon */}
        <section
          id="home"
          className="min-h-[calc(100vh-4rem)] flex flex-col justify-between relative overflow-hidden"
        >
          <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 pt-4 pb-2">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-5"
            >
            {/* Status Pill with rotating sparkle */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border shadow-inner backdrop-blur-xl"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.04)",
                borderColor: palette.borderDark,
              }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-4 h-4" style={{ color: palette.accent }} />
              </motion.div>
              <span className="text-xs sm:text-sm font-medium text-slate-300">
                KL University â€¢ B.Tech in Artificial Intelligence & Data Science â€¢ CGPA: 9.58 / 10.0
              </span>
            </motion.div>

            {/* Name with Animated Shimmer Gradient */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-3"
            >
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.1]">
                Hi, I'm{" "}
                <motion.span
                  className="bg-clip-text text-transparent bg-gradient-to-r inline-block"
                  style={{
                    backgroundImage: `linear-gradient(135deg, #ffffff 15%, ${palette.primary} 70%, ${palette.accent} 100%)`,
                    backgroundSize: "200% 200%",
                  }}
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                >
                  Dhruv B
                </motion.span>
              </h1>

              {/* SDE Candidate Positioning with Motion Primitives TextMorph */}
              <div className="text-lg sm:text-2xl font-semibold tracking-tight text-slate-200 flex items-center justify-center gap-2 flex-wrap min-h-[44px]">
                <span className="text-slate-400">Software Development | Specializing in</span>
                <TextMorph
                  words={[
                    "Backend & Full-Stack Systems",
                    "Java & Spring Boot APIs",
                    "PostgreSQL & Hibernate",
                    "Kotlin & Native Android",
                    "Competitive Coding (968+ Solved)",
                  ]}
                  className="font-bold underline decoration-2 underline-offset-8"
                  style={{
                    color: palette.accent,
                    textDecorationColor: palette.primary,
                  }}
                />
              </div>

              {/* Subtext */}
              <p className="text-sm sm:text-base text-slate-300 font-medium max-w-2xl mx-auto pt-1">
                B.Tech in AI & Data Science @ KL University • Class of 2028 • <span className="text-white font-bold">CGPA: 9.58 / 10.0</span>
              </p>
            </motion.div>

            {/* Professional Summary from Resume */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed pt-1"
            >
              Engineering robust backend architectures, full-stack web applications, and native Android prototypes
              with Java, Spring Boot, PostgreSQL, React, and Kotlin. Solved 968+ algorithmic problems and competed in
              146 rated contests across major competitive programming platforms.
            </motion.p>

            {/* Hero CTAs with Magnetic Spring & Hover Ripple */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap items-center justify-center gap-4 pt-2"
            >
              <Magnetic strength={0.18}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    onClick={() => scrollTo("projects")}
                    size="lg"
                    className="relative group overflow-hidden px-8 py-5 rounded-xl text-sm font-semibold shadow-xl text-white border-0 cursor-pointer"
                    style={{
                      backgroundColor: palette.primary,
                      boxShadow: `0 8px 24px -4px ${palette.glow}`,
                    }}
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <FolderOpen className="w-4 h-4" />
                      Explore Projects
                      <motion.div
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity }}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </motion.div>
                    </span>
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{
                        background: `linear-gradient(90deg, ${palette.primary}, ${palette.secondary})`,
                      }}
                    />
                  </Button>
                </motion.div>
              </Magnetic>

              <Magnetic strength={0.18}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="px-8 py-5 rounded-xl text-sm font-semibold border transition-all hover:bg-white/5 text-slate-200 cursor-pointer"
                    style={{
                      borderColor: palette.borderDark,
                      backgroundColor: "rgba(255,255,255,0.02)",
                    }}
                  >
                    <a href="/Resume.pdf?v=2" download="Dhruv_B_Resume.pdf">
                      <Download className="w-4 h-4 mr-2" style={{ color: palette.accent }} />
                      Download Resume (PDF)
                    </a>
                  </Button>
                </motion.div>
              </Magnetic>

              {/* Social Profiles with Magnetic Lift */}
              <div className="flex items-center gap-2 pl-2">
                <Magnetic strength={0.2}>
                  <motion.a
                    href="https://github.com/Dhruv-1309"
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-xl border flex items-center justify-center text-slate-300 hover:text-white transition-all duration-150 backdrop-blur-md shadow-sm"
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.04)",
                      borderColor: palette.borderDark,
                    }}
                    aria-label="GitHub Profile"
                  >
                    <Github className="w-4 h-4" />
                  </motion.a>
                </Magnetic>
                <Magnetic strength={0.2}>
                  <motion.a
                    href="https://www.linkedin.com/in/dhruvb-tech"
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-xl border flex items-center justify-center text-slate-300 hover:text-white transition-all duration-150 backdrop-blur-md shadow-sm"
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.04)",
                      borderColor: palette.borderDark,
                    }}
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </motion.a>
                </Magnetic>
                <Magnetic strength={0.2}>
                  <motion.a
                    href="https://codolio.com/profile/Dhruv_13"
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-xl border flex items-center justify-center text-slate-300 hover:text-white transition-all duration-150 backdrop-blur-md shadow-sm"
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.04)",
                      borderColor: palette.borderDark,
                    }}
                    aria-label="Codolio Profile (968+ Solved)"
                    title="Codolio Competitive Programming Profile"
                  >
                    <Code2 className="w-4 h-4 text-amber-400" />
                  </motion.a>
                </Magnetic>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Skiper UI Infinite Tech Marquee - Visible at bottom of Home screen */}
        <div className="relative z-10 border-y border-white/5 py-2.5 bg-black/30 w-full mt-auto" aria-label="Core Technology Ribbon">
          <TechMarquee />
        </div>
      </section>

        {/* Haikei Organic Wave Divider */}
        <HaikeiWaveDivider />

        {/* ABOUT & EDUCATION SECTION */}
        <section
          id="about"
          className="pt-6 pb-12 sm:pt-8 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-2.5"
          >
            <span
              className="text-xs font-medium px-3 py-1 rounded-full border inline-block"
              style={{
                backgroundColor: `${palette.primary}15`,
                borderColor: palette.borderDark,
                color: palette.accent,
              }}
            >
              Academic Background & Education
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Education & Engineering Foundation
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Dedicated student at KL University focused on data structures, algorithms,
              backend architectures, and mobile prototypes.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Education Card (Animaster 3D Tilt + Motion Primitives Spotlight) */}
            <div className="lg:col-span-6 space-y-6">
              <TiltCard maxTilt={8}>
                <SpotlightCard className="p-6 sm:p-8 h-full flex flex-col justify-between">
                  <div className="space-y-6">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg border"
                      style={{
                        backgroundColor: `${palette.primary}25`,
                        borderColor: `${palette.primary}44`,
                        color: palette.accent,
                      }}
                    >
                      <GraduationCap className="w-6 h-6" />
                    </motion.div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium text-emerald-400 border-emerald-500/30 bg-emerald-500/10">
                          <Award className="w-3.5 h-3.5" />
                          <span>Academic Standing</span>
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                        Bachelor of Technology – Artificial Intelligence & Data Science
                      </h3>
                      <p
                        className="text-sm font-semibold"
                        style={{ color: palette.primary }}
                      >
                        KL University (Koneru Lakshmaiah Education Foundation)
                      </p>
                      <p className="text-xs text-slate-400">
                        2024 – 2028 (Expected) • Undergraduate
                      </p>
                    </div>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Solid engineering foundation in Data Structures & Algorithms, Object-Oriented Programming (OOP),
                      RESTful API architectures, and database design. Hands-on project experience with Spring Boot,
                      PostgreSQL, React, and Kotlin Android SDK.
                    </p>

                    {/* Exact CGPA: 9.58 / 10.0 */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="p-4 rounded-xl border flex items-center justify-between"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.02)",
                        borderColor: palette.borderDark,
                      }}
                    >
                      <div>
                        <p className="text-xs text-slate-400 font-medium">
                          Cumulative Grade Point Average
                        </p>
                        <p
                          className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-0.5"
                          style={{ color: palette.accent }}
                        >
                          9.58 / 10.0
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-emerald-400 font-medium">
                          Verified Official Grade
                        </span>
                        <p className="text-xs text-slate-400">KL University</p>
                      </div>
                    </motion.div>

                    {/* Competitive Programming & DSA Achievements */}
                    <div
                      className="p-4 rounded-xl border space-y-3"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.02)",
                        borderColor: palette.borderDark,
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Code2 className="w-4 h-4 text-amber-400" />
                          <span className="text-xs font-semibold text-white">Competitive Programming & DSA</span>
                        </div>
                        <a
                          href="https://codolio.com/profile/Dhruv_13"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] font-mono text-cyan-400 hover:underline flex items-center gap-1"
                        >
                          Codolio Profile
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Solved <strong className="text-white">968+</strong> algorithmic problems and competed in <strong className="text-white">146 rated contests</strong> across LeetCode, CodeChef, Codeforces, AtCoder, GeeksforGeeks, and HackerRank over <span className="text-emerald-400 font-medium">240+ active coding days</span>.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                        <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5 space-y-1">
                          <span className="text-amber-400 font-semibold block">LeetCode Milestones</span>
                          <p className="text-slate-300">100 Days & 50 Days Badges (2026)</p>
                          <p className="text-slate-400">257 DSA solved • 43 contests • Peak rating 1,439</p>
                        </div>
                        <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/5 space-y-1">
                          <span className="text-amber-400 font-semibold block">CodeChef Badges</span>
                          <p className="text-slate-300">500+ Solved & 50+ Contests Badges</p>
                          <p className="text-slate-400">677 problems solved across 96 contests</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-slate-400">
                    <CheckCircle2
                      className="w-4 h-4"
                      style={{ color: palette.accent }}
                    />
                    <span>AI Fluency for Students – Certificate of Completion (2024)</span>
                  </div>
                </SpotlightCard>
              </TiltCard>
            </div>

            {/* Interactive Terminal */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <InteractiveTerminal />
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section
          id="skills"
          className="pt-6 pb-12 sm:pt-8 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-2.5"
          >
            <span
              className="text-xs font-medium px-3 py-1 rounded-full border inline-block"
              style={{
                backgroundColor: `${palette.primary}15`,
                borderColor: palette.borderDark,
                color: palette.accent,
              }}
            >
              Technical Core
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Technical Skills
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Verified skills directly supported by project implementations and coursework.
            </p>
          </motion.div>

          <SkillsMatrix />
        </section>

        {/* Haikei Organic Wave Divider (Flipped) */}
        <HaikeiWaveDivider flip={true} />

        {/* PROJECTS SECTION */}
        <section
          id="projects"
          className="pt-6 pb-12 sm:pt-8 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-2.5"
          >
            <span
              className="text-xs font-medium px-3 py-1 rounded-full border inline-block"
              style={{
                backgroundColor: `${palette.primary}15`,
                borderColor: palette.borderDark,
                color: palette.accent,
              }}
            >
              Verified Academic Projects
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Featured Projects
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Concrete implementations built, tested, and verifiable in an engineering interview.
            </p>
          </motion.div>

          {/* Projects Grid with Staggered Entrance */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch"
          >
            {VERIFIED_PROJECTS.map((project, idx) => {
              const isFlagship = idx === 0;

              return (
                <motion.div key={project.id} variants={fadeInUp}>
                  <TiltCard maxTilt={6}>
                    <SpotlightCard className="h-full flex flex-col justify-between overflow-hidden relative group">
                      {isFlagship && (
                        <BorderBeam
                          size={240}
                          duration={10}
                          colorFrom={palette.primary}
                          colorTo={palette.accent}
                        />
                      )}

                      <div className="flex-1 flex flex-col">
                        {/* Image Thumbnail with smooth hover zoom */}
                        <div className="relative aspect-video w-full overflow-hidden rounded-t-xl flex-shrink-0 bg-slate-950">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                          {project.screenshots && project.screenshots.length > 0 && (
                            <span
                              className="absolute bottom-3 left-3 text-[11px] font-medium px-2 py-0.5 rounded-full border backdrop-blur-md flex items-center gap-1 shadow-sm"
                              style={{
                                backgroundColor: "rgba(0,0,0,0.65)",
                                borderColor: "rgba(255,255,255,0.15)",
                                color: palette.accent,
                              }}
                            >
                              <Layers className="w-3 h-3" />
                              {project.screenshots.length} App Views
                            </span>
                          )}

                          {isFlagship && (
                            <motion.div
                              animate={{ scale: [1, 1.04, 1] }}
                              transition={{ duration: 3, repeat: Infinity }}
                              className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold tracking-wider border shadow-md flex items-center gap-1 text-white"
                              style={{
                                backgroundColor: palette.primary,
                                borderColor: `${palette.primary}88`,
                              }}
                            >
                              <Star className="w-3 h-3 fill-current" />
                              Flagship
                            </motion.div>
                          )}

                          <span
                            className="absolute bottom-3 right-3 text-xs font-medium px-2.5 py-1 rounded-full border backdrop-blur-md"
                            style={{
                              backgroundColor: "rgba(0,0,0,0.6)",
                              borderColor: palette.borderDark,
                              color: palette.accent,
                            }}
                          >
                            {project.category}
                          </span>
                        </div>

                        {/* Content */}
                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-2">
                            <h3 className="text-lg font-bold text-white group-hover:text-slate-200 transition-colors">
                              {project.title}
                            </h3>
                            <p className="text-xs text-slate-400 font-medium">
                              {project.subtitle}
                            </p>
                            <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 pt-1">
                              {project.description}
                            </p>
                          </div>

                          {/* Tech Badges with hover lift */}
                          <div className="min-h-[52px] flex flex-wrap content-start gap-1.5 pt-2">
                            {project.techStack.slice(0, 4).map((tech) => (
                              <motion.div
                                key={tech}
                                whileHover={{ scale: 1.08, y: -1 }}
                                transition={{ type: "spring", stiffness: 400 }}
                              >
                                <Badge
                                  variant="outline"
                                  className="text-xs font-medium px-2.5 py-0.5 border text-slate-300 rounded-md cursor-default"
                                  style={{ borderColor: palette.borderDark }}
                                >
                                  {tech}
                                </Badge>
                              </motion.div>
                            ))}
                            {project.techStack.length > 4 && (
                              <motion.div whileHover={{ scale: 1.08, y: -1 }}>
                                <Badge
                                  variant="outline"
                                  className="text-xs font-medium px-2 py-0.5 border text-slate-400 rounded-md cursor-default"
                                  style={{ borderColor: palette.borderDark }}
                                >
                                  +{project.techStack.length - 4}
                                </Badge>
                              </motion.div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="p-6 pt-4 mt-auto flex items-center justify-between border-t border-white/5">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedProject(project)}
                          className="text-xs font-semibold px-0 text-white hover:text-white flex items-center gap-1.5 group/btn cursor-pointer"
                          style={{ color: palette.accent }}
                        >
                          Deep-Dive Details
                          <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        </Button>

                        <div className="flex items-center gap-2">
                          {project.liveUrl && (
                            <motion.a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.06 }}
                              whileTap={{ scale: 0.94 }}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium text-white transition-colors"
                              style={{
                                backgroundColor: `${palette.primary}22`,
                                borderColor: `${palette.primary}55`,
                                color: palette.accent,
                              }}
                              aria-label={`Open ${project.title} live application`}
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span>Live</span>
                            </motion.a>
                          )}

                          <motion.a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.06 }}
                            whileTap={{ scale: 0.94 }}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-300 hover:text-white transition-colors"
                            aria-label={`View ${project.title} source code on GitHub`}
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>Source Code</span>
                          </motion.a>
                        </div>
                      </div>
                    </SpotlightCard>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* RESUME SECTION - Dedicated section with distinct page presence */}
        <section
          id="resume"
          className="min-h-[75vh] flex flex-col justify-center py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto scroll-mt-20"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-2.5"
          >
            <span
              className="text-xs font-medium px-3 py-1 rounded-full border inline-block"
              style={{
                backgroundColor: `${palette.primary}15`,
                borderColor: palette.borderDark,
                color: palette.accent,
              }}
            >
              Verified Credentials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Curriculum Vitae & Resume
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Comprehensive record of university coursework at KL University, verified academic projects, and software engineering competencies.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="space-y-6"
          >
            <TiltCard maxTilt={4}>
              <SpotlightCard className="p-8 sm:p-10 relative overflow-hidden">
                <BorderBeam
                  size={320}
                  duration={12}
                  colorFrom={palette.primary}
                  colorTo={palette.accent}
                />

                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                  <div className="space-y-3 max-w-xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-medium text-emerald-400 border-emerald-500/30 bg-emerald-500/10">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Verified PDF Resume Available
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      Dhruv B — Official Resume
                    </h3>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Software Development | Backend & Full-Stack Engineering | Android Development. Comprehensive academic record at KL University (CGPA: 9.58 / 10.0), 968+ competitive programming solutions, and production project prototypes (DSA Tracker, Contestory, PocketLog).
                    </p>

                    {/* Quick Resume Highlights */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-left">
                      <div className="p-2.5 rounded-lg border bg-white/[0.02]" style={{ borderColor: palette.borderDark }}>
                        <span className="text-[10px] text-slate-400 font-mono block">EDUCATION</span>
                        <span className="text-xs font-semibold text-white">KL University</span>
                        <span className="text-[11px] text-emerald-400 block font-mono">CGPA: 9.58 / 10.0</span>
                      </div>
                      <div className="p-2.5 rounded-lg border bg-white/[0.02]" style={{ borderColor: palette.borderDark }}>
                        <span className="text-[10px] text-slate-400 font-mono block">COMPETITIVE CODING</span>
                        <span className="text-xs font-semibold text-white">968+ Problems</span>
                        <span className="text-[11px] text-emerald-400 block font-mono">146 Contests</span>
                      </div>
                      <div className="p-2.5 rounded-lg border bg-white/[0.02]" style={{ borderColor: palette.borderDark }}>
                        <span className="text-[10px] text-slate-400 font-mono block">PROJECTS</span>
                        <span className="text-xs font-semibold text-white">3 Verified</span>
                        <span className="text-[11px] text-slate-300 block">Full-Stack & Android</span>
                      </div>
                      <div className="p-2.5 rounded-lg border bg-white/[0.02]" style={{ borderColor: palette.borderDark }}>
                        <span className="text-[10px] text-slate-400 font-mono block">CORE STACK</span>
                        <span className="text-xs font-semibold text-white">Java · Spring · Kotlin</span>
                        <span className="text-[11px] text-slate-300 block">PostgreSQL · React</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row md:flex-col gap-3 flex-shrink-0 w-full sm:w-auto">
                    <Magnetic strength={0.18}>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full">
                        <Button
                          asChild
                          size="lg"
                          className="w-full px-7 py-5 rounded-xl text-sm font-semibold shadow-xl text-white cursor-pointer"
                          style={{
                            backgroundColor: palette.primary,
                            boxShadow: `0 8px 24px -4px ${palette.glow}`,
                          }}
                        >
                          <a href="/Resume.pdf?v=2" download="Dhruv_B_Resume.pdf">
                            <Download className="w-4 h-4 mr-2" />
                            Download Resume (PDF)
                          </a>
                        </Button>
                      </motion.div>
                    </Magnetic>

                    <a
                      href="/Resume.pdf?v=2"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-300 hover:text-white transition-colors text-center"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      View in New Tab
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </TiltCard>
          </motion.div>
        </section>

        {/* Haikei Organic Wave Divider between Resume and Contact */}
        <HaikeiWaveDivider flip={true} />

        {/* CONTACT SECTION - Dedicated Get In Touch section */}
        <section
          id="contact"
          className="min-h-[75vh] flex flex-col justify-center py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-2.5"
          >
            <span
              className="text-xs font-medium px-3 py-1 rounded-full border inline-block"
              style={{
                backgroundColor: `${palette.primary}15`,
                borderColor: palette.borderDark,
                color: palette.accent,
              }}
            >
              Contact & Profiles
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Get In Touch
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Available for Software Development Engineer (SDE) internship opportunities and technical conversations.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto"
          >
            {/* Email Card - Entire card is clickable */}
            <motion.div variants={fadeInUp}>
              <a
                href="mailto:dhruvb324@gmail.com"
                className="block group/contact h-full cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan-500"
                aria-label="Send direct email to dhruvb324@gmail.com"
              >
                <SpotlightCard className="p-6 text-center space-y-4 h-full flex flex-col justify-between transition-colors group-hover/contact:border-slate-500">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center border shadow-md"
                    style={{
                      backgroundColor: `${palette.primary}20`,
                      borderColor: `${palette.primary}44`,
                      color: palette.accent,
                    }}
                  >
                    <Mail className="w-5 h-5" />
                  </motion.div>
                  <div>
                    <h3 className="font-bold text-white text-base flex items-center justify-center gap-1.5 group-hover/contact:text-cyan-400 transition-colors">
                      Direct Email
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover/contact:opacity-100 group-hover/contact:translate-x-0.5 group-hover/contact:-translate-y-0.5 transition-all" />
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">Primary communication</p>
                  </div>
                  <span
                    className="inline-block text-xs font-semibold group-hover/contact:underline break-all"
                    style={{ color: palette.primary }}
                  >
                    dhruvb324@gmail.com
                  </span>
                </SpotlightCard>
              </a>
            </motion.div>

            {/* LinkedIn Card - Entire card is clickable */}
            <motion.div variants={fadeInUp}>
              <a
                href="https://www.linkedin.com/in/dhruvb-tech"
                target="_blank"
                rel="noopener noreferrer"
                className="block group/contact h-full cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
                aria-label="Visit LinkedIn profile"
              >
                <SpotlightCard
                  spotlightColor="#3b82f6"
                  className="p-6 text-center space-y-4 h-full flex flex-col justify-between transition-colors group-hover/contact:border-blue-500/50"
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center border shadow-md"
                    style={{
                      backgroundColor: "rgba(59, 130, 246, 0.2)",
                      borderColor: "rgba(59, 130, 246, 0.4)",
                      color: "#60a5fa",
                    }}
                  >
                    <Linkedin className="w-5 h-5" />
                  </motion.div>
                  <div>
                    <h3 className="font-bold text-white text-base flex items-center justify-center gap-1.5 group-hover/contact:text-blue-400 transition-colors">
                      LinkedIn
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover/contact:opacity-100 group-hover/contact:translate-x-0.5 group-hover/contact:-translate-y-0.5 transition-all" />
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">Professional network</p>
                  </div>
                  <span
                    className="inline-block text-xs font-semibold group-hover/contact:underline"
                    style={{ color: palette.primary }}
                  >
                    in/dhruvb-tech
                  </span>
                </SpotlightCard>
              </a>
            </motion.div>

            {/* GitHub Card - Entire card is clickable */}
            <motion.div variants={fadeInUp}>
              <a
                href="https://github.com/Dhruv-1309"
                target="_blank"
                rel="noopener noreferrer"
                className="block group/contact h-full cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-purple-500"
                aria-label="Visit GitHub repositories"
              >
                <SpotlightCard
                  spotlightColor="#a855f7"
                  className="p-6 text-center space-y-4 h-full flex flex-col justify-between transition-colors group-hover/contact:border-purple-500/50"
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center border shadow-md"
                    style={{
                      backgroundColor: "rgba(168, 85, 247, 0.2)",
                      borderColor: "rgba(168, 85, 247, 0.4)",
                      color: "#c084fc",
                    }}
                  >
                    <Github className="w-5 h-5" />
                  </motion.div>
                  <div>
                    <h3 className="font-bold text-white text-base flex items-center justify-center gap-1.5 group-hover/contact:text-purple-400 transition-colors">
                      GitHub
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover/contact:opacity-100 group-hover/contact:translate-x-0.5 group-hover/contact:-translate-y-0.5 transition-all" />
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">Project repositories</p>
                  </div>
                  <span
                    className="inline-block text-xs font-semibold group-hover/contact:underline"
                    style={{ color: palette.primary }}
                  >
                    github.com/Dhruv-1309
                  </span>
                </SpotlightCard>
              </a>
            </motion.div>

            {/* Codolio Card - Entire card is clickable */}
            <motion.div variants={fadeInUp}>
              <a
                href="https://codolio.com/profile/Dhruv_13"
                target="_blank"
                rel="noopener noreferrer"
                className="block group/contact h-full cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-amber-500"
                aria-label="Visit Codolio competitive programming profile"
              >
                <SpotlightCard
                  spotlightColor="#f59e0b"
                  className="p-6 text-center space-y-4 h-full flex flex-col justify-between transition-colors group-hover/contact:border-amber-500/50"
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center border shadow-md"
                    style={{
                      backgroundColor: "rgba(245, 158, 11, 0.2)",
                      borderColor: "rgba(245, 158, 11, 0.4)",
                      color: "#fbbf24",
                    }}
                  >
                    <Code2 className="w-5 h-5" />
                  </motion.div>
                  <div>
                    <h3 className="font-bold text-white text-base flex items-center justify-center gap-1.5 group-hover/contact:text-amber-400 transition-colors">
                      Codolio Profile
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover/contact:opacity-100 group-hover/contact:translate-x-0.5 group-hover/contact:-translate-y-0.5 transition-all" />
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">Competitive coding stats</p>
                  </div>
                  <span
                    className="inline-block text-xs font-semibold group-hover/contact:underline"
                    style={{ color: palette.primary }}
                  >
                    profile/Dhruv_13
                  </span>
                </SpotlightCard>
              </a>
            </motion.div>
          </motion.div>

          {/* Quick Copy Email Action with interactive feedback */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
          >
            <motion.button
              onClick={handleCopyEmail}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-mono text-slate-300 hover:text-white transition-all backdrop-blur-md cursor-pointer shadow-sm hover:bg-white/5"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.03)",
                borderColor: palette.borderDark,
              }}
              aria-label="Copy email address to clipboard"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 font-medium">Copied dhruvb324@gmail.com!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-400" />
                  <span>Click to copy email: dhruvb324@gmail.com</span>
                </>
              )}
            </motion.button>

            <span className="text-xs font-mono text-slate-400">
              Phone: <strong className="text-slate-300 font-medium">+91-9933260140</strong>
            </span>
          </motion.div>
        </section>

        {/* FOOTER */}
        <footer
          className="border-t py-8 px-4 sm:px-6 lg:px-8 mt-8 pb-24 text-center text-xs text-slate-400 space-y-2"
          style={{ borderColor: palette.borderDark }}
        >
          <p className="text-slate-300">
            Designed & Developed by{" "}
            <span className="text-white font-semibold">Dhruv B</span>.
          </p>
          <p className="text-xs text-slate-400">
            Software Development | Backend & Full-Stack · Android Development • Java · Kotlin · Spring Boot · React · PostgreSQL
          </p>
          <p className="text-xs text-slate-400 font-mono">
            KL University (Koneru Lakshmaiah Education Foundation) • B.Tech in AI & Data Science • Class of 2028 • CGPA: 9.58 / 10.0
          </p>
        </footer>
      </main>

      {/* Floating Navigation Dock */}
      <FloatingDock activeSection={activeSection} />

      {/* Project Deep-Dive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
