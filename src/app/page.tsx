"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  GraduationCap, 
  Sparkles, 
  PlayCircle, 
  Calendar, 
  Quote, 
  Globe, 
  AlertTriangle, 
  Users, 
  Check, 
  MapPin, 
  HelpCircle, 
  Brain, 
  Award, 
  Flame, 
  Eye, 
  FileText, 
  Send, 
  User, 
  Mail, 
  TrendingUp, 
  Rocket, 
  Heart, 
  ArrowRight,
  Menu,
  X,
  CheckCircle2,
  XCircle,
  Sun,
  Moon
} from "lucide-react";
import CalendlyButton from "../components/CalendlyButton";
import ContactForm from "../components/ContactForm";

// --- Types & Interfaces ---
interface Message {
  sender: "student" | "ai";
  text: string;
}

interface ChipOption {
  text: string;
  response: string;
}

interface SubjectData {
  meta: string;
  standard: string;
  script: Message[];
  options: ChipOption[];
}

interface AllocationItem {
  name: string;
  amount: string;
  desc: string;
  color: string;
}

// --- Mock Data ---
const SIMULATIONS: Record<string, SubjectData> = {
  math: {
    meta: "Math · Grade 7 · FCPS SOL 7.4",
    standard: "FCPS SOL 7.4",
    script: [
      { sender: "student", text: "I don't get fractions at all. What even is 3/4?" },
      { sender: "ai", text: "Imagine a pizza cut into 4 equal slices. If you eat 3, you've had 3 out of 4 equal parts — that's 3/4.\n\nNow: if you cut the same pizza into 8 slices and want the same amount, how many slices would you take?" }
    ],
    options: [
      { text: "Is it 6 slices?", response: "Spot on! 6 out of 8 is the exact same amount. You just multiplied both parts of the fraction by 2.\n\nWhat would happen if we cut the pizza into 12 slices and wanted that same portion?" },
      { text: "I'm still a bit confused.", response: "No problem at all! Let's think of it as sharing money. If you have $4.00, and you give me $3.00, what fraction of your money did you give me?" }
    ]
  },
  ela: {
    meta: "ELA · Grade 8 · MCPS W.8.1",
    standard: "MCPS W.8.1",
    script: [
      { sender: "student", text: "My teacher said my essay doesn't have a clear argument. I don't know how to fix it." },
      { sender: "ai", text: "Good signal from your teacher. Before we fix it, let's find what's there.\n\nIf someone asked you in one sentence what you're trying to convince them of — what would you say?" }
    ],
    options: [
      { text: "School uniforms should be banned.", response: "Clear and strong! That sentence is your core claim.\n\nNow, to make it an argument, why should they be banned? What is the main reason you'd give to convince a principal?" },
      { text: "I'm not sure what I'm arguing.", response: "That's completely fine. Think about the topic you were assigned. What is your personal stance on it? If you had to argue with a friend about it, what side would you take?" }
    ]
  },
  science: {
    meta: "Science · Grade 6 · DCPS 6-LS2-4",
    standard: "DCPS 6-LS2-4",
    script: [
      { sender: "student", text: "Why do animals go extinct? Is it always humans' fault?" },
      { sender: "ai", text: "Extinctions happened long before humans existed — think about the dinosaurs.\n\nWhat do you think caused species to disappear back then?" }
    ],
    options: [
      { text: "Maybe an asteroid or volcanoes?", response: "Exactly! Asteroids and volcanoes caused massive, rapid shifts in the climate and food supply.\n\nHow do human actions today change local environments compared to an asteroid?" },
      { text: "They couldn't find food or water.", response: "Spot on. When the environment changes, food and water sources can dry up.\n\nIf plants die because of a sudden temperature shift, what happens to the plant-eaters? How does that chain reaction start?" }
    ]
  }
};

const ALLOCATIONS: AllocationItem[] = [
  {
    name: "Engineering (40%)",
    amount: "$10,000",
    desc: "Ingestion of detailed pacing guides/standards across DMV districts. Core NLP model tuning for high-precision Socratic prompting.",
    color: "hsl(255, 85%, 60%)"
  },
  {
    name: "Product Development (30%)",
    amount: "$7,500",
    desc: "Development of student progress tracking dashboard, gamified reward systems, persistent concept memory engines, and parent visibility dashboards.",
    color: "hsl(180, 80%, 45%)"
  },
  {
    name: "Go-to-Market (20%)",
    amount: "$5,000",
    desc: "District alignment campaigns, direct student acquisition across targeted pilot schools, and onboarding support materials for mentors.",
    color: "hsl(45, 90%, 55%)"
  },
  {
    name: "Operations & Legal (10%)",
    amount: "$2,500",
    desc: "Legal framework setup, COPPA and data privacy validation, hosting architecture scalability, and basic licensing integrations.",
    color: "hsl(0, 80%, 60%)"
  }
];

// --- Custom Animated Count Hook ---
const useAnimatedCount = (target: number, startAnimation: boolean, duration: number = 1800) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startAnimation) return;
    
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [target, startAnimation, duration]);

  return count;
};

// --- Custom Reusable Scroll-Triggered Typewriter Heading Component ---
interface TypewriterHeadingProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4";
  prefix?: React.ReactNode;
  speed?: number;
  delay?: number;
}

const TypewriterHeading: React.FC<TypewriterHeadingProps> = ({
  text,
  className = "",
  as: Component = "h2",
  prefix,
  speed = 50,
  delay = 0,
}) => {
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;

    let index = 0;
    const startTimeout = setTimeout(() => {
      const timer = setInterval(() => {
        if (index < text.length) {
          setTyped(text.slice(0, index + 1));
          index++;
        } else {
          clearInterval(timer);
          setDone(true);
        }
      }, speed);
      return () => clearInterval(timer);
    }, delay);

    return () => clearTimeout(startTimeout);
  }, [visible, text, speed, delay]);

  return (
    <Component ref={ref as any} className={className}>
      {prefix}
      {typed}
      {!done && visible && <span className="typewriter-cursor">|</span>}
    </Component>
  );
};

export default function Home() {
  // --- Theme State ---
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("light", savedTheme === "light");
    } else {
      const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
      if (prefersLight) {
        setTheme("light");
        document.documentElement.classList.add("light");
      }
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    document.documentElement.classList.toggle("light", nextTheme === "light");
  };

  // --- Navigation & Carousel States ---
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSubheadIndex, setActiveSubheadIndex] = useState(0);

  // --- Typewriter Headline States ---
  const [typedText1, setTypedText1] = useState("");
  const [typedText2, setTypedText2] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const text1 = "Every Student Deserves a Tutor Who ";
  const text2 = "Knows Their School.";

  useEffect(() => {
    let index1 = 0;
    let index2 = 0;
    let timer2: NodeJS.Timeout;

    const timer1 = setInterval(() => {
      if (index1 < text1.length) {
        setTypedText1(text1.slice(0, index1 + 1));
        index1++;
      } else {
        clearInterval(timer1);
        timer2 = setInterval(() => {
          if (index2 < text2.length) {
            setTypedText2(text2.slice(0, index2 + 1));
            index2++;
          } else {
            clearInterval(timer2);
            setIsTypingComplete(true);
          }
        }, 55);
      }
    }, 35);

    return () => {
      clearInterval(timer1);
      if (timer2) clearInterval(timer2);
    };
  }, []);

  // Subheadline rotation timer
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSubheadIndex((prev) => (prev === 0 ? 1 : 0));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // --- Scroll-Triggered Stats Observer ---
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStatsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const tutoringCount = useAnimatedCount(123, statsVisible);
  const studentsCount = useAnimatedCount(50, statsVisible);

  // --- Chat Simulator States ---
  const [activeSubject, setActiveSubject] = useState<"math" | "ela" | "science">("math");
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const [suggestedChips, setSuggestedChips] = useState<ChipOption[]>([]);
  const [typing, setTyping] = useState(false);
  const [customInput, setCustomInput] = useState("");
  const [inputDisabled, setInputDisabled] = useState(true);
  const chatBodyRef = useRef<HTMLDivElement>(null);
  const activeScriptTimer = useRef<NodeJS.Timeout | null>(null);

  // Scroll chat window to bottom
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [chatHistory, typing]);

  // Run the dialogue sequence
  const startChatSequence = async (subjectKey: "math" | "ela" | "science") => {
    // Clear state
    setChatHistory([]);
    setSuggestedChips([]);
    setInputDisabled(true);
    setTyping(false);

    if (activeScriptTimer.current) {
      clearTimeout(activeScriptTimer.current);
    }

    const data = SIMULATIONS[subjectKey];

    // Helper to chain messages with typing animation
    const runSequence = async () => {
      // 1. First Student Message
      const turn1 = data.script[0];
      setChatHistory([turn1]);
      
      // 2. Typing indicator delay
      await new Promise(resolve => {
        activeScriptTimer.current = setTimeout(resolve, 1200);
      });
      setTyping(true);

      // 3. Second AI Socratic Message
      await new Promise(resolve => {
        activeScriptTimer.current = setTimeout(resolve, 1600);
      });
      setTyping(false);
      const turn2 = data.script[1];
      setChatHistory(prev => [...prev, turn2]);

      // 4. Reveal branching chips
      setSuggestedChips(data.options);
      setInputDisabled(false);
    };

    runSequence();
  };

  useEffect(() => {
    startChatSequence(activeSubject);
    return () => {
      if (activeScriptTimer.current) clearTimeout(activeScriptTimer.current);
    };
  }, [activeSubject]);

  const handleChipClick = async (option: ChipOption) => {
    setSuggestedChips([]);
    setInputDisabled(true);
    
    // Add student claim
    setChatHistory(prev => [...prev, { sender: "student", text: option.text }]);

    // AI typing indicator
    await new Promise(resolve => setTimeout(resolve, 600));
    setTyping(true);

    // AI Socratic response
    await new Promise(resolve => setTimeout(resolve, 1800));
    setTyping(false);
    setChatHistory(prev => [...prev, { sender: "ai", text: option.response }]);

    setInputDisabled(false);
  };

  const handleCustomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = customInput.trim();
    if (!text || inputDisabled) return;

    setCustomInput("");
    setInputDisabled(true);
    setChatHistory(prev => [...prev, { sender: "student", text }]);

    await new Promise(resolve => setTimeout(resolve, 600));
    setTyping(true);

    await new Promise(resolve => setTimeout(resolve, 2000));
    setTyping(false);

    const cleanText = text.toLowerCase();
    let response = "";

    // Socratic custom logic engine
    if (cleanText.includes("answer") || cleanText.includes("give me") || cleanText.includes("what is the solution")) {
      response = "I know you're looking for the answer, but finding it yourself is where the real learning happens. Let's break it down. What's the very first step you'd take to solve this?";
    } else if (cleanText.includes("why") || cleanText.includes("how")) {
      response = "That is the core question. What if you try changing one variable? What do you think would happen to the overall equation or ecosystem?";
    } else if (cleanText.includes("fraction") || cleanText.includes("pizza") || cleanText.includes("slices")) {
      response = "Great connection back to the pizza analogy. Let's imagine you ate 1 slice out of 3. What fraction is that, and what if we double the size?";
    } else {
      response = "That's an interesting perspective! Let's examine that a bit closer. What evidence or rule from your classroom lesson supports that idea?";
    }

    setChatHistory(prev => [...prev, { sender: "ai", text: response }]);
    setInputDisabled(false);
  };

  // --- Funding Allocation States ---
  const [activeAllocIndex, setActiveAllocIndex] = useState(0);

  return (
    <>
      <div className="notebook-grid"></div>
      <div className="glow-points">
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
      </div>

      {/* Header Navigation */}
      <header className="main-header">
        <div className="container nav-container">
            <div className="logo">
              <span className="logo-icon"><GraduationCap /></span>
              <span className="logo-text">Educately<span className="logo-accent">AI</span></span>
              <span className="status-badge"><span className="pulse-dot"></span> Pre-Seed Open</span>
            </div>
          
          <nav className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`} id="navMenu">
            <a href="#problem" className="nav-link" onClick={() => setMobileMenuOpen(false)}>The Problem</a>
            <a href="#product" className="nav-link" onClick={() => setMobileMenuOpen(false)}>The Product</a>
            <a href="#simulator" className="nav-link" onClick={() => setMobileMenuOpen(false)}>See It In Action</a>
            <a href="#traction" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Traction</a>
            <a href="#founder" className="nav-link" onClick={() => setMobileMenuOpen(false)}>The Founder</a>
            <a href="#market" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Market</a>
            <a href="#ask" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Pre-Seed Ask</a>
            {/* Mobile menu CTA: visible inside expanded hamburger menu */}
            <div className="nav-cta mobile-menu-cta">
              <a href="#contact" className="btn btn-outline nav-btn" onClick={() => setMobileMenuOpen(false)}>Talk to the Founder</a>
            </div>
          </nav>

          <div className="nav-cta">
            <button 
              className="theme-toggle-btn" 
              onClick={toggleTheme} 
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a href="#contact" className="btn btn-outline nav-btn">Talk to the Founder</a>
          </div>

          <div className="mobile-header-actions">
            <button 
              className="theme-toggle-btn" 
              onClick={toggleTheme} 
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button 
              className="mobile-toggle" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero-section" id="hero">
          <div className="container hero-container">
            <div className="hero-content">
              <div className="tagline-badge">
                <Sparkles /> Every Student. Every School. Every Curriculum.
              </div>
              <h1 className="hero-title">
                {typedText1}
                <span className="gradient-text">{typedText2}</span>
                {!isTypingComplete && <span className="typewriter-cursor">|</span>}
              </h1>
              <div className="subhead-carousel">
                <p className={`subhead-text ${activeSubheadIndex === 0 ? 'active' : ''}`}>
                  Two students. Ten miles apart. Different curricula. <span className="text-white">One AI that knows the difference.</span>
                </p>
                <p className={`subhead-text ${activeSubheadIndex === 1 ? 'active' : ''}`}>
                  Khan Academy teaches the world. <span className="text-white">We teach what your school assigned for Tuesday.</span>
                </p>
              </div>
              <div className="hero-actions">
                <a href="#simulator" className="btn btn-primary"><PlayCircle size={18} /> See How It Works</a>
                <a href="#contact" className="btn btn-secondary"><Calendar size={18} /> Talk to the Founder</a>
              </div>
            </div>

            {/* Quote Card */}
            <div className="hero-quote-card">
              <div className="card-notebook-header">
                <span className="notebook-hole"></span>
                <span className="notebook-hole"></span>
                <span className="notebook-hole"></span>
                <span className="notebook-tag">MISSION STATEMENT</span>
              </div>
              <div className="quote-content">
                <Quote className="quote-icon" />
                <blockquote>
                  "A first-generation student in Southeast DC has the same ambition as a kid in Bethesda — but not the same shot. We built the tutor that closes that gap."
                </blockquote>
                <div className="quote-author">
                  <div className="author-details">
                    <cite className="author-name">Jayaram Srinivasan</cite>
                    <span className="author-title">Founder & CEO, Educately AI</span>
                  </div>
                  <div>
                    <span className="district-badge dcps">DCPS</span>
                    <span className="district-badge mcps">MCPS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Problem Section */}
        <section className="problem-section" id="problem" ref={statsRef}>
          <div className="container">
            <div className="section-header text-center">
              <TypewriterHeading
                text="The Problem"
                className="section-title"
                prefix={<span className="header-number">01. </span>}
              />
              <p className="section-subtitle">Why traditional AI tutors fail the classroom reality.</p>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon-wrapper"><Globe /></div>
                <div className="stat-value">${statsVisible ? tutoringCount : 0}B</div>
                <div className="stat-desc">Tutoring market size with zero curriculum precision</div>
              </div>
              <div className="stat-card alert-card">
                <div className="stat-icon-wrapper"><AlertTriangle /></div>
                <div className="stat-value">0</div>
                <div className="stat-desc">Competitor platforms mapped to local district curricula</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon-wrapper"><Users /></div>
                <div className="stat-value">{statsVisible ? studentsCount : 0}M+</div>
                <div className="stat-desc">US students struggling without a curriculum-aware tutor</div>
              </div>
            </div>

            {/* The Wall Visual */}
            <div className="wall-container">
              <div className="wall-text">
                <TypewriterHeading
                  text="Ten Miles Apart. Worlds Away."
                  as="h3"
                />
                <p>
                  A student in <strong>Fairfax County (FCPS)</strong> and one in <strong>Falls Church (FCCPS)</strong> are ten miles apart — but studying entirely different curricula. Every tutoring app treats them identically.
                </p>
                <p>
                  Students who care deeply fall behind not from a lack of effort, but from a lack of tools built specifically for their school's pacing guides and state standards.
                </p>
                <div className="wall-quote-box">
                  <p>Private tutors who know the district cost <strong>$80–$150 an hour</strong>.</p>
                  <div className="wall-divider"></div>
                  <p className="highlight-warning">That is not a gap. <strong>That is a wall.</strong></p>
                </div>
              </div>
              <div className="wall-visual">
                <div className="district-comparison-box">
                  <div className="district-node fcps-node">
                    <span className="node-tag">Fairfax County (FCPS)</span>
                    <div className="node-content">
                      <div className="node-line"><Check size={16} className="text-cyan" /> SOL Standard 7.4</div>
                      <div className="node-line"><Calendar size={16} className="text-cyan" /> Week 12 Pacing</div>
                    </div>
                  </div>
                  <div className="wall-brick-barrier">
                    <span className="wall-label">THE CURRICULUM WALL</span>
                  </div>
                  <div className="district-node dcps-node">
                    <span className="node-tag">Falls Church (FCCPS)</span>
                    <div className="node-content">
                      <div className="node-line"><Check size={16} className="text-indigo" /> Common Core 7.RP.A</div>
                      <div className="node-line"><Calendar size={16} className="text-indigo" /> Week 10 Pacing</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Product Section */}
        <section className="product-section" id="product">
          <div className="container">
            <div className="section-header text-center">
              <TypewriterHeading
                text="The Product"
                className="section-title"
                prefix={<span className="header-number">02. </span>}
              />
              <p className="section-subtitle">Educately AI is not a chatbot. It is a curriculum-aware learning engine.</p>
            </div>

            <div className="product-grid">
              {/* Card 1 */}
              <div className="feature-card">
                <div className="feature-header">
                  <span className="feature-icon"><MapPin /></span>
                  <span className="feature-tag">CORE TECH</span>
                </div>
                <h3>District Curriculum Mapping</h3>
                <p>Every session is tied to the exact pacing guide of the student's district — FCPS, MCPS, DCPS, and expanding.</p>
                <div className="district-tags">
                  <span className="tag">FCPS</span>
                  <span className="tag">MCPS</span>
                  <span className="tag">DCPS</span>
                  <span className="tag">+ Expanding</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="feature-card">
                <div className="feature-header">
                  <span className="feature-icon"><HelpCircle /></span>
                  <span className="feature-tag">METHODOLOGY</span>
                </div>
                <h3>Socratic AI Engine</h3>
                <p>The AI never gives the answer. It asks the guiding question that makes the student find it for themselves.</p>
                <div className="feature-graphic-socratic">
                  <div className="chat-bubble-mini question">What if we cut it in half?</div>
                  <div className="chat-bubble-mini answer">Ah, that makes 2 parts!</div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="feature-card">
                <div className="feature-header">
                  <span className="feature-icon"><Brain /></span>
                  <span className="feature-tag">MEMORY</span>
                </div>
                <h3>Persistent AI Memory</h3>
                <p>Every session builds on the last. The AI remembers exactly what the student struggled with and adapts future lessons.</p>
                <div className="memory-indicator">
                  <span className="memory-node active">Fractions</span>
                  <span className="memory-line"></span>
                  <span className="memory-node active">Decimals</span>
                  <span className="memory-line"></span>
                  <span className="memory-node pending">Ratios</span>
                </div>
              </div>

              {/* Card 4 */}
              <div className="feature-card">
                <div className="feature-header">
                  <span className="feature-icon"><Award /></span>
                  <span className="feature-tag">ENGAGEMENT</span>
                </div>
                <h3>Gamified Progress</h3>
                <p>Curriculum XP, streak tracking, mastery badges — the same psychological mechanics as Duolingo, built for academics.</p>
                <div className="gamified-preview">
                  <div className="streak-badge"><Flame /> 5 Day Streak</div>
                  <div className="xp-bar-wrapper">
                    <div className="xp-bar-fill" style={{ width: "75%" }}></div>
                    <span className="xp-label">1,240 / 1,500 XP</span>
                  </div>
                </div>
              </div>

              {/* Card 5 */}
              <div className="feature-card">
                <div className="feature-header">
                  <span className="feature-icon"><Users /></span>
                  <span className="feature-tag">SOCIAL</span>
                </div>
                <h3>Classroom Leaderboards</h3>
                <p>Students compete within their grade and district only. 100% COPPA-compliant, using anonymous, fun academic aliases.</p>
                <div className="leaderboard-preview">
                  <div className="leader-row first">
                    <span>🥇 CalculusCoyote</span>
                    <span>4,890 XP</span>
                  </div>
                  <div className="leader-row active-user">
                    <span>🥈 QuantumQuokka (You)</span>
                    <span>4,210 XP</span>
                  </div>
                </div>
              </div>

              {/* Card 6 */}
              <div className="feature-card">
                <div className="feature-header">
                  <span className="feature-icon"><Eye /></span>
                  <span className="feature-tag">TRANSPARENCY</span>
                </div>
                <h3>Parent & Teacher Visibility</h3>
                <p>Weekly progress reports export automatically. Every XP point and conceptual milestone is transparent to parents and teachers.</p>
                <div className="report-preview-btn">
                  <FileText size={16} /> View Weekly Report PDF
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* See It In Action (Simulator) */}
        <section className="simulator-section" id="simulator">
          <div className="container">
            <div className="section-header text-center">
              <TypewriterHeading
                text="See It In Action"
                className="section-title"
                prefix={<span className="header-number">03. </span>}
              />
              <p className="section-subtitle">Experience how the Socratic AI guides students through their local standards.</p>
            </div>

            {/* Chat Simulator */}
            <div className="sim-wrapper">
              {/* Sidebar */}
              <div className="sim-sidebar">
                <div className="sim-sidebar-title">Select Demo Standard</div>
                <button 
                  className={`sim-tab ${activeSubject === 'math' ? 'active' : ''}`} 
                  onClick={() => setActiveSubject('math')}
                >
                  <div className="tab-badge math-badge">Math</div>
                  <div className="tab-info">
                    <h4>Grade 7 · Rational Numbers</h4>
                    <p>FCPS SOL 7.4</p>
                  </div>
                </button>
                <button 
                  className={`sim-tab ${activeSubject === 'ela' ? 'active' : ''}`} 
                  onClick={() => setActiveSubject('ela')}
                >
                  <div className="tab-badge ela-badge">ELA</div>
                  <div className="tab-info">
                    <h4>Grade 8 · Argumentative</h4>
                    <p>MCPS W.8.1</p>
                  </div>
                </button>
                <button 
                  className={`sim-tab ${activeSubject === 'science' ? 'active' : ''}`} 
                  onClick={() => setActiveSubject('science')}
                >
                  <div className="tab-badge science-badge">Science</div>
                  <div className="tab-info">
                    <h4>Grade 6 · Ecosystems</h4>
                    <p>DCPS 6-LS2-4</p>
                  </div>
                </button>
              </div>

              {/* Chat Device */}
              <div className="chat-device">
                {/* Header */}
                <div className="chat-header">
                  <div className="chat-dot-indicators">
                    <span className="dot red"></span>
                    <span className="dot yellow"></span>
                    <span className="dot green"></span>
                  </div>
                  <div className="chat-title-info">
                    <span className="chat-ai-name">Educately AI Tutor</span>
                    <span className="chat-status" id="chat-meta">{SIMULATIONS[activeSubject].meta}</span>
                  </div>
                  <span className="chat-standard-pill">{SIMULATIONS[activeSubject].standard}</span>
                </div>

                {/* Body */}
                <div className="chat-body" ref={chatBodyRef}>
                  {chatHistory.map((msg, idx) => (
                    <div className={`chat-msg ${msg.sender}`} key={idx}>
                      <span className="msg-header">
                        {msg.sender === 'student' ? 'Student' : 'Educately AI'}
                      </span>
                      <div className="msg-bubble">
                        {msg.text.split('\n').map((para, i) => (
                          <React.Fragment key={i}>
                            {para}
                            {i < msg.text.split('\n').length - 1 && <br />}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  ))}

                  {/* Typing Indicator */}
                  {typing && (
                    <div className="chat-msg ai typing-indicator-msg">
                      <span className="msg-header">Educately AI</span>
                      <div className="msg-bubble typing-bubble">
                        <span className="typing-dot"></span>
                        <span className="typing-dot"></span>
                        <span className="typing-dot"></span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input & suggestions footer */}
                <div className="chat-footer">
                  <div className="suggested-prompts-container">
                    {suggestedChips.map((chip, idx) => (
                      <button 
                        className="prompt-chip" 
                        key={idx}
                        onClick={() => handleChipClick(chip)}
                      >
                        {chip.text}
                      </button>
                    ))}
                  </div>

                  <form className="input-row" onSubmit={handleCustomSubmit}>
                    <input 
                      type="text" 
                      placeholder={inputDisabled ? "Tutor is thinking..." : "Type your own question or solution..."}
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      disabled={inputDisabled}
                      id="chat-input"
                    />
                    <button 
                      type="submit" 
                      className="btn-send"
                      disabled={inputDisabled || !customInput.trim()}
                    >
                      <Send size={18} />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Traction Section */}
        <section className="traction-section" id="traction">
          <div className="container">
            <div className="section-header text-center">
              <TypewriterHeading
                text="Traction"
                className="section-title"
                prefix={<span className="header-number">04. </span>}
              />
              <p className="section-subtitle">Educately AI is not a pitch deck. It is a product being built right now.</p>
            </div>

            <div className="traction-grid">
              <div className="traction-card">
                <div className="traction-number">01</div>
                <div className="traction-content">
                  <h3>Engine in Active Development</h3>
                  <p>Our core AI tutoring engine is running curriculum-aware sessions inside active internal testing frameworks.</p>
                </div>
              </div>
              <div className="traction-card">
                <div className="traction-number">02</div>
                <div className="traction-content">
                  <h3>Curriculum Data Live</h3>
                  <p>Pacing guides and educational standards ingested and searchable by standard across FCPS, MCPS, and DCPS.</p>
                </div>
              </div>
              <div className="traction-card">
                <div className="traction-number">03</div>
                <div className="traction-content">
                  <h3>Pilot Mentoring Active</h3>
                  <p>We are running active pilot mentoring programs serving low-income K-12 students across the DMV region.</p>
                </div>
              </div>
              <div className="traction-card">
                <div className="traction-number">04</div>
                <div className="traction-content">
                  <h3>YC F2026 & Pre-Seed</h3>
                  <p>YC Fellowship 2026 application submitted. Pre-seed funding round is currently open for early alignment.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="founder-section" id="founder">
          <div className="container founder-container">
            <div className="founder-image-wrapper">
              <div className="founder-placeholder-avatar">
                <div className="avatar-glow"></div>
                <User size={64} className="avatar-icon" />
                <span className="founder-badge-overlay"><Award size={12} /> GWU</span>
              </div>
              <div className="founder-meta-badges">
                <span className="f-badge">Gilman Scholar</span>
                <span className="f-badge">Leidos BI Analyst</span>
                <span className="f-badge">DMV K-12 Mentor</span>
              </div>
            </div>

            <div className="founder-content">
              <div className="section-header">
                <TypewriterHeading
                  text="The Founder"
                  className="section-title"
                  prefix={<span className="header-number">05. </span>}
                />
                <h3 className="founder-name">Jayaram Srinivasan</h3>
                <p className="founder-subtitle">GWU Information Systems · Gilman Scholar · Leidos BI Analyst</p>
              </div>
              <p className="founder-bio">
                He has spent years mentoring underserved K-12 students across the DMV region and built Educately AI to solve the problem he witnessed firsthand: students falling behind not from a lack of effort, but from a lack of tools built specifically for their school.
              </p>
              
              <div className="ethos-card">
                <div className="ethos-header">THE EDUCATELY AI ETHOS</div>
                <p className="ethos-quote">
                  "Show up because you care. Say the hard truth. Build something real."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Market & Competition Section */}
        <section className="market-section" id="market">
          <div className="container">
            <div className="section-header text-center">
              <TypewriterHeading
                text="Market & Competition"
                className="section-title"
                prefix={<span className="header-number">06. </span>}
              />
              <p className="section-subtitle">Solving a $123 Billion problem with localized curriculum precision.</p>
            </div>

            {/* Market Stats */}
            <div className="market-totals">
              <div className="market-stat">
                <h4>$123B</h4>
                <p>Total Addressable Market (TAM) — Global tutoring</p>
              </div>
              <div className="market-stat">
                <h4>$38B</h4>
                <p>Serviceable Addressable Market (SAM) — US K-12</p>
              </div>
              <div className="market-stat">
                <h4>7%</h4>
                <p>Annual Market Growth Rate (CAGR)</p>
              </div>
            </div>

            <div className="market-narrative text-center">
              <p>The tutoring market has never been mapped to local district curriculum at scale.</p>
              <p>No platform checks all four boxes: <strong>District Precision</strong>, <strong>Persistent AI Memory</strong>, <strong>True Personalization</strong>, and a <strong>Freemium Model</strong>. Educately AI checks all four.</p>
            </div>

            {/* Comparison Table */}
            <div className="table-container">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Platform</th>
                    <th>District Curriculum</th>
                    <th>AI Memory</th>
                    <th>Personalization</th>
                    <th>Freemium</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="highlight-row">
                    <td className="platform-name">
                      <span className="educately-icon-td"><GraduationCap size={14} /></span> Educately AI
                    </td>
                    <td><span className="check-icon"><CheckCircle2 size={16} /> Yes</span></td>
                    <td><span className="check-icon"><CheckCircle2 size={16} /> Yes</span></td>
                    <td><span className="check-icon"><CheckCircle2 size={16} /> Yes</span></td>
                    <td><span className="check-icon"><CheckCircle2 size={16} /> Yes</span></td>
                  </tr>
                  <tr>
                    <td className="platform-name">Khan Academy</td>
                    <td><span className="partial-icon"><HelpCircle size={16} /> Partial</span></td>
                    <td><span className="cross-icon"><XCircle size={16} /> No</span></td>
                    <td><span className="partial-icon"><HelpCircle size={16} /> Partial</span></td>
                    <td><span className="check-icon"><CheckCircle2 size={16} /> Yes</span></td>
                  </tr>
                  <tr>
                    <td className="platform-name">Chegg</td>
                    <td><span className="cross-icon"><XCircle size={16} /> No</span></td>
                    <td><span className="cross-icon"><XCircle size={16} /> No</span></td>
                    <td><span className="cross-icon"><XCircle size={16} /> No</span></td>
                    <td><span className="cross-icon"><XCircle size={16} /> No</span></td>
                  </tr>
                  <tr>
                    <td className="platform-name">Google Classroom</td>
                    <td><span className="partial-icon"><HelpCircle size={16} /> Partial</span></td>
                    <td><span className="cross-icon"><XCircle size={16} /> No</span></td>
                    <td><span className="cross-icon"><XCircle size={16} /> No</span></td>
                    <td><span className="check-icon"><CheckCircle2 size={16} /> Yes</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* The Ask / Pre-seed Section */}
        <section className="ask-section" id="ask">
          <div className="container">
            <div className="section-header text-center">
              <TypewriterHeading
                text="The Pre-Seed Ask"
                className="section-title"
                prefix={<span className="header-number">07. </span>}
              />
              <TypewriterHeading
                text="$25K to Launch a Movement"
                className="ask-title"
                as="h3"
              />
              <p className="section-subtitle">Piloting 3 school districts. Proving retention. Positioning for Seed.</p>
            </div>

            <div className="ask-grid">
              {/* Fund Allocation dial */}
              <div className="allocation-panel">
                <h3>Fund Allocation</h3>
                <p className="panel-desc">Hover or tap on segments to inspect our deployment plan.</p>
                
                <div className="allocation-container">
                  <div className="chart-wrapper">
                    <svg className="donut-chart" viewBox="0 0 100 100">
                      <circle className="donut-hole" cx="50" cy="50" r="40" fill="transparent"></circle>
                      <circle className="donut-ring" cx="50" cy="50" r="40" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="8"></circle>
                      
                      {/* 40% Eng */}
                      <circle 
                        className="donut-segment" 
                        cx="50" cy="50" r="40" 
                        fill="transparent" 
                        stroke="hsl(255, 85%, 60%)" 
                        strokeWidth={activeAllocIndex === 0 ? 11 : 8}
                        strokeDasharray="100.53 150.79" 
                        strokeDashoffset="0"
                        onMouseEnter={() => setActiveAllocIndex(0)}
                        onClick={() => setActiveAllocIndex(0)}
                      ></circle>
                      
                      {/* 30% Prod */}
                      <circle 
                        className="donut-segment" 
                        cx="50" cy="50" r="40" 
                        fill="transparent" 
                        stroke="hsl(180, 80%, 45%)" 
                        strokeWidth={activeAllocIndex === 1 ? 11 : 8}
                        strokeDasharray="75.40 175.92" 
                        strokeDashoffset="-100.53"
                        onMouseEnter={() => setActiveAllocIndex(1)}
                        onClick={() => setActiveAllocIndex(1)}
                      ></circle>
                      
                      {/* 20% GTM */}
                      <circle 
                        className="donut-segment" 
                        cx="50" cy="50" r="40" 
                        fill="transparent" 
                        stroke="hsl(45, 90%, 55%)" 
                        strokeWidth={activeAllocIndex === 2 ? 11 : 8}
                        strokeDasharray="50.27 201.05" 
                        strokeDashoffset="-175.93"
                        onMouseEnter={() => setActiveAllocIndex(2)}
                        onClick={() => setActiveAllocIndex(2)}
                      ></circle>
                      
                      {/* 10% Ops */}
                      <circle 
                        className="donut-segment" 
                        cx="50" cy="50" r="40" 
                        fill="transparent" 
                        stroke="hsl(0, 80%, 60%)" 
                        strokeWidth={activeAllocIndex === 3 ? 11 : 8}
                        strokeDasharray="25.13 226.19" 
                        strokeDashoffset="-226.2"
                        onMouseEnter={() => setActiveAllocIndex(3)}
                        onClick={() => setActiveAllocIndex(3)}
                      ></circle>
                    </svg>
                    <div className="chart-center-label">
                      <span className="label-value">$25K</span>
                      <span className="label-sub">Pre-Seed</span>
                    </div>
                  </div>

                  {/* Allocation Display */}
                  <div className="allocation-details">
                    <div className="alloc-detail-card" style={{ opacity: 1, transform: "none" }}>
                      <div className="alloc-color-bar" style={{ backgroundColor: ALLOCATIONS[activeAllocIndex].color }}></div>
                      <h4>{ALLOCATIONS[activeAllocIndex].name}</h4>
                      <p className="alloc-price">{ALLOCATIONS[activeAllocIndex].amount}</p>
                      <p className="alloc-desc-text">{ALLOCATIONS[activeAllocIndex].desc}</p>
                    </div>
                  </div>
                </div>

                {/* Legend list */}
                <div className="legend-list">
                  {ALLOCATIONS.map((item, index) => (
                    <div 
                      className={`legend-item ${activeAllocIndex === index ? 'active' : ''}`}
                      key={index}
                      onMouseEnter={() => setActiveAllocIndex(index)}
                      onClick={() => setActiveAllocIndex(index)}
                    >
                      <span className="legend-dot" style={{ backgroundColor: item.color }}></span>
                      <span>{item.name.split(' ')[0]} {item.name.split(' ')[1]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Goals */}
              <div className="goals-panel">
                <div className="card-notebook-header">
                  <span className="notebook-hole"></span>
                  <span className="notebook-hole"></span>
                  <span className="notebook-hole"></span>
                  <span className="notebook-tag">12-MONTH PLAN</span>
                </div>
                <div className="goals-content">
                  <h3>Milestones & Roadmap</h3>
                  <ul className="roadmap-list">
                    <li>
                      <div className="roadmap-marker"><CheckCircle2 /></div>
                      <div className="roadmap-text">
                        <strong>Launch Pilots in 3 Districts</strong>
                        <p>Expand live testing into three major target school districts within the region.</p>
                      </div>
                    </li>
                    <li>
                      <div className="roadmap-marker"><TrendingUp /></div>
                      <div className="roadmap-text">
                        <strong>Prove Student Retention</strong>
                        <p>Validate pacing-guide-aware tutoring against classroom outcomes to prove organic retention.</p>
                      </div>
                    </li>
                    <li>
                      <div className="roadmap-marker"><Rocket /></div>
                      <div className="roadmap-text">
                        <strong>Position for Seed Round</strong>
                        <p>Build institutional metrics to raise full institutional seed capital.</p>
                      </div>
                    </li>
                  </ul>

                  <div className="integrity-quote">
                    <Heart className="integrity-icon" />
                    <blockquote>
                      "We respond to every message within 5 business days. We do not ghost. Every contact gets a reply."
                    </blockquote>
                    <cite>— Educately AI Pledge</cite>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="contact-section" id="contact">
          <div className="container text-center">
            <h2 className="contact-tagline">Every Student. Every School. Every Curriculum.</h2>
            <TypewriterHeading
              text="Join the Movement"
              className="section-title"
            />
            <p className="section-subtitle">Let's talk about closing the academic gap together.</p>

            <div className="contact-actions-grid">
              <CalendlyButton />

              <ContactForm />

              <a href="http://educately.ai" target="_blank" rel="noopener noreferrer" className="contact-card">
                <div className="contact-card-icon"><Globe /></div>
                <h3>Official Domain</h3>
                <p className="contact-url">educately.ai</p>
                <span className="contact-action-hint">Visit Site <ArrowRight /></span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="main-footer">
        <div className="container footer-container">
          <div className="footer-brand">
            <span className="logo-text">Educately<span className="logo-accent">AI</span></span>
            <p>© 2026 Educately AI. All rights reserved.</p>
          </div>
          <div className="footer-links">
            <a href="#hero">Back to Top</a>
            <a href="#problem">The Problem</a>
            <a href="#product">The Product</a>
            <a href="#simulator">Simulator</a>
          </div>
        </div>
      </footer>
    </>
  );
}
