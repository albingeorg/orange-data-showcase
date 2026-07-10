import { useRef, useState, useEffect } from "react";
import { ExternalLink, Github, FileQuestion, TrendingUp, ChevronLeft, ChevronRight } from "lucide-react";

type Project = {
  icon: JSX.Element;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  highlight: boolean;
  link: string;
  image?: string;
  emoji: string;
  accent: string;
  category: "ai-ml" | "genai";
};

const projects: Project[] = [
  {
    icon: <Github size={22} />,
    emoji: "🤖",
    accent: "linear-gradient(135deg, hsl(24 95% 60%), hsl(38 95% 65%))",
    title: "GitHub Explainer",
    subtitle: "LLM-Powered Repository Chatbot",
    description:
      "Built an LLM-powered chatbot that analyses GitHub repositories and explains functions interactively. Designed a RAG pipeline with LangChain, Hugging Face embeddings (all-MiniLM-L6-v2), and FAISS vector store, then integrated Google Gemini API for contextual Q&A.",
    tags: ["LangChain", "Hugging Face", "FAISS", "Gemini API", "Flask", "RAG"],
    highlight: true,
    link: "https://github.com/albingeorg",
    category: "genai",
    // image: githubExplainerImg,
  },
  {
    icon: <FileQuestion size={22} />,
    emoji: "📝",
    accent: "linear-gradient(135deg, hsl(20 90% 62%), hsl(30 92% 68%))",
    title: "Interview Question Creator",
    subtitle: "Automated Q&A from PDFs",
    description:
      "FastAPI application that generates interview-style Q&A from uploaded PDFs. Built a LangChain RAG pipeline with Sentence Transformers and FAISS for semantic search. Features an interactive Bootstrap frontend with CSV export.",
    tags: ["FastAPI", "LangChain", "Sentence Transformers", "FAISS", "Bootstrap"],
    highlight: false,
    link: "https://github.com/albingeorg",
    category: "ai-ml",
    // image: interviewCreatorImg,
  },
  {
    icon: <TrendingUp size={22} />,
    emoji: "📈",
    accent: "linear-gradient(135deg, hsl(28 92% 58%), hsl(42 94% 66%))",
    title: "Financial Stock Analysis",
    subtitle: "RAG-Powered Market Intelligence",
    description:
      "Implemented a RAG system combining LlamaIndex with Gemini API to analyse financial news and reports. Indexed stock-related articles into a vector database for retrieval-based competitor analysis and stock outlooks via a Streamlit interface.",
    tags: ["LlamaIndex", "Gemini API", "Vector DB", "Streamlit", "RAG"],
    highlight: false,
    link: "https://github.com/albingeorg",
    category: "ai-ml",
    // image: stockAnalysisImg,
  },
];

const filterLabels: { key: "all" | "ai-ml" | "genai"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "ai-ml", label: "AI/ML" },
  { key: "genai", label: "GenAI" },
];

const delayClasses = ["delay-100", "delay-200", "delay-300"];

export default function Projects() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [filter, setFilter] = useState<"all" | "ai-ml" | "genai">("all");

  const filteredProjects = projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll);
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  useEffect(() => {
    checkScroll();
  }, [filter]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -340 : 340, behavior: "smooth" });
  };

  return (
    <section id="projects" className="section-pad bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-10">
          <div className="section-divider mx-auto mb-4 reveal" />
          <h2
            className="text-4xl md:text-5xl font-bold reveal delay-100"
            style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.1 }}
          >
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p
            className="mt-3 text-base max-w-md mx-auto reveal delay-200"
            style={{ color: "hsl(var(--muted-foreground))" }}
          >
            End-to-end AI systems — from embeddings to production deployment.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex justify-center flex-wrap gap-3 mb-10 reveal delay-300">
          {filterLabels.map((btn) => {
            const active = filter === btn.key;
            return (
              <button
                key={btn.key}
                onClick={() => setFilter(btn.key)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 border ${
                  active
                    ? "shadow-md"
                    : "hover:border-[hsl(var(--brand-orange))] hover:text-[hsl(var(--brand-orange))]"
                }`}
                style={{
                  background: active
                    ? "hsl(var(--brand-orange))"
                    : "hsl(var(--background))",
                  color: active
                    ? "hsl(0 0% 100%)"
                    : "hsl(var(--foreground))",
                  borderColor: active
                    ? "transparent"
                    : "hsl(var(--border))",
                }}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* Scroll container with arrows */}
        <div className="relative">
          {/* Fade edges */}
          <div
            className="absolute left-0 top-0 bottom-0 w-12 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right, hsl(var(--background)), transparent)" }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-12 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to left, hsl(var(--background)), transparent)" }}
          />

          {/* Left Arrow */}
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-md"
            style={{
              background: canScrollLeft ? "hsl(var(--brand-orange))" : "hsl(var(--muted))",
              color: canScrollLeft ? "hsl(0 0% 100%)" : "hsl(var(--muted-foreground))",
              opacity: canScrollLeft ? 1 : 0.4,
              cursor: canScrollLeft ? "pointer" : "default",
            }}
            aria-label="Scroll left"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-md"
            style={{
              background: canScrollRight ? "hsl(var(--brand-orange))" : "hsl(var(--muted))",
              color: canScrollRight ? "hsl(0 0% 100%)" : "hsl(var(--muted-foreground))",
              opacity: canScrollRight ? 1 : 0.4,
              cursor: canScrollRight ? "pointer" : "default",
            }}
            aria-label="Scroll right"
          >
            <ChevronRight size={18} />
          </button>

          {/* Scrollable cards */}
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto pb-4 px-6 scroll-smooth"
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: "hsl(var(--brand-orange) / 0.4) hsl(var(--brand-orange-light))",
            }}
          >
            {filteredProjects.map((proj, i) => (
              <div
                key={proj.title}
                className={`group flex flex-col flex-shrink-0 w-80 rounded-2xl overflow-hidden bg-card border reveal ${delayClasses[i % delayClasses.length]}`}
                style={{
                  borderColor: proj.highlight
                    ? "hsl(var(--brand-orange) / 0.5)"
                    : "hsl(var(--border))",
                  borderWidth: proj.highlight ? 2 : 1,
                  boxShadow: "0 2px 12px hsl(var(--brand-orange) / 0.06)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 14px 34px hsl(var(--brand-orange) / 0.18)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 2px 12px hsl(var(--brand-orange) / 0.06)";
                }}
              >
                {/* Cover */}
                <div
                  className="relative w-full aspect-[16/10] overflow-hidden"
                  style={{ background: proj.image ? "transparent" : proj.accent }}
                >
                  {proj.image ? (
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <>
                      <div
                        className="absolute inset-0 opacity-40"
                        style={{
                          backgroundImage:
                            "radial-gradient(circle at 20% 30%, hsl(0 0% 100% / 0.35) 0%, transparent 45%), radial-gradient(circle at 80% 70%, hsl(0 0% 100% / 0.2) 0%, transparent 45%)",
                        }}
                      />
                      <div
                        className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            "linear-gradient(hsl(0 0% 100% / 0.15) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100% / 0.15) 1px, transparent 1px)",
                          backgroundSize: "22px 22px",
                        }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-6xl drop-shadow-md">{proj.emoji}</span>
                      </div>
                    </>
                  )}

                  {proj.highlight && (
                    <div
                      className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-md"
                      style={{
                        background: "hsl(var(--brand-orange))",
                        color: "hsl(0 0% 100%)",
                      }}
                    >
                      Featured
                    </div>
                  )}

                  <div
                    className="absolute bottom-3 left-3 w-11 h-11 rounded-xl flex items-center justify-center backdrop-blur-md"
                    style={{
                      background: "hsl(0 0% 100% / 0.92)",
                      color: "hsl(var(--brand-orange))",
                      border: "1px solid hsl(var(--brand-orange) / 0.2)",
                      boxShadow: "0 4px 12px hsl(0 0% 0% / 0.08)",
                    }}
                  >
                    {proj.icon}
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-base mb-0.5">{proj.title}</h3>
                  <p
                    className="text-xs font-medium mb-3"
                    style={{ color: "hsl(var(--brand-orange))" }}
                  >
                    {proj.subtitle}
                  </p>
                  <p
                    className="text-sm leading-relaxed flex-1 mb-4"
                    style={{ color: "hsl(var(--foreground) / 0.68)" }}
                  >
                    {proj.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proj.tags.map((t) => (
                      <span key={t} className="skill-badge">
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold mt-auto transition-colors"
                    style={{ color: "hsl(var(--brand-orange))" }}
                  >
                    View on GitHub <ExternalLink size={12} />
                  </a>
                </div>

                {/* Bottom accent bar */}
                <div
                  className="h-1 w-full"
                  style={{
                    background:
                      "linear-gradient(90deg, hsl(var(--brand-orange)), hsl(var(--brand-amber)))",
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Publication */}
        <div className="mt-10 portfolio-card reveal delay-400">
          <div className="flex items-start gap-4">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
              style={{ background: "hsl(var(--brand-orange-light))" }}
            >
              📄
            </div>
            <div>
              <span
                className="text-xs font-semibold tracking-widest uppercase"
                style={{ color: "hsl(var(--brand-orange))" }}
              >
                Research Publication
              </span>
              <h3 className="font-bold text-base mt-1 mb-2">
                Enhancing Educational Assessment: Seymor Quiz Platform's Adaptive Approach
              </h3>
              <p
                className="text-sm"
                style={{ color: "hsl(var(--foreground) / 0.68)" }}
              >
                Research focused on overcoming limitations of static quiz platforms by building an
                adaptive system using C++ and advanced Data Structures, enabling personalised learning pathways.
              </p>
              <div className="flex gap-2 mt-3">
                {["C++", "Data Structures", "Adaptive Learning"].map((t) => (
                  <span key={t} className="skill-badge">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
