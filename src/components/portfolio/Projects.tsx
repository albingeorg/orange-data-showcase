import { ExternalLink, Github, Bot, FileQuestion, TrendingUp } from "lucide-react";

const projects = [
  {
    icon: <Github size={22} />,
    title: "GitHub Explainer",
    subtitle: "LLM-Powered Repository Chatbot",
    description:
      "Built an LLM-powered chatbot that analyses GitHub repositories and explains functions interactively. Designed a RAG pipeline with LangChain, Hugging Face embeddings (all-MiniLM-L6-v2), and FAISS vector store, then integrated Google Gemini API for contextual Q&A.",
    tags: ["LangChain", "Hugging Face", "FAISS", "Gemini API", "Flask", "RAG"],
    highlight: true,
    link: "https://github.com/albingeorg",
  },
  {
    icon: <FileQuestion size={22} />,
    title: "Interview Question Creator",
    subtitle: "Automated Q&A from PDFs",
    description:
      "FastAPI application that generates interview-style Q&A from uploaded PDFs. Built a LangChain RAG pipeline with Sentence Transformers and FAISS for semantic search. Features an interactive Bootstrap frontend with CSV export.",
    tags: ["FastAPI", "LangChain", "Sentence Transformers", "FAISS", "Bootstrap"],
    highlight: false,
    link: "https://github.com/albingeorg",
  },
  {
    icon: <TrendingUp size={22} />,
    title: "Financial Stock Analysis",
    subtitle: "RAG-Powered Market Intelligence",
    description:
      "Implemented a RAG system combining LlamaIndex with Gemini API to analyse financial news and reports. Indexed stock-related articles into a vector database for retrieval-based competitor analysis and stock outlooks via a Streamlit interface.",
    tags: ["LlamaIndex", "Gemini API", "Vector DB", "Streamlit", "RAG"],
    highlight: false,
    link: "https://github.com/albingeorg",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-pad bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14">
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

        {/* Horizontal scroll container */}
        <div className="relative">
          {/* Fade edges */}
          <div
            className="absolute left-0 top-0 bottom-0 w-8 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right, hsl(var(--background)), transparent)" }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-8 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to left, hsl(var(--background)), transparent)" }}
          />

          <div
            className="flex gap-5 overflow-x-auto pb-4 scroll-smooth"
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: "hsl(var(--brand-orange) / 0.4) hsl(var(--brand-orange-light))",
            }}
          >
          {projects.map((proj, i) => (
            <div
              key={i}
              className={`portfolio-card flex flex-col flex-shrink-0 w-80 reveal delay-${i * 150 + 100} ${
                proj.highlight
                  ? "border-2"
                  : ""
              }`}
              style={
                proj.highlight
                  ? { borderColor: "hsl(var(--brand-orange) / 0.5)" }
                  : {}
              }
            >
              {proj.highlight && (
                <div
                  className="text-xs font-semibold px-2 py-0.5 rounded-full self-start mb-3"
                  style={{
                    background: "hsl(var(--brand-orange))",
                    color: "hsl(0 0% 100%)",
                  }}
                >
                  Featured
                </div>
              )}

              {/* Icon */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{
                  background: "hsl(var(--brand-orange-light))",
                  color: "hsl(var(--brand-orange))",
                }}
              >
                {proj.icon}
              </div>

              <h3 className="font-bold text-base mb-0.5">{proj.title}</h3>
              <p
                className="text-xs font-medium mb-3"
                style={{ color: "hsl(var(--brand-orange))" }}
              >
                {proj.subtitle}
              </p>
              <p
                className="text-sm leading-relaxed flex-1 mb-5"
                style={{ color: "hsl(var(--foreground) / 0.68)" }}
              >
                {proj.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {proj.tags.map((t) => (
                  <span key={t} className="skill-badge">
                    {t}
                  </span>
                ))}
              </div>

              {/* Link */}
              <a
                href={proj.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold mt-auto transition-colors"
                style={{ color: "hsl(var(--brand-orange))" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color =
                    "hsl(var(--brand-orange-dark))")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "hsl(var(--brand-orange))")
                }
              >
                View on GitHub <ExternalLink size={12} />
              </a>
            </div>
          ))}
          </div>{/* end flex scroll */}
        </div>{/* end relative wrapper */}

        {/* Publication */}
        <div className="mt-10 portfolio-card reveal delay-400">
          <div className="flex items-start gap-4">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
              style={{
                background: "hsl(var(--brand-orange-light))",
              }}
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
                Enhancing Educational Assessment: Seymor Quiz Platform's
                Adaptive Approach
              </h3>
              <p
                className="text-sm"
                style={{ color: "hsl(var(--foreground) / 0.68)" }}
              >
                Research focused on overcoming limitations of static quiz
                platforms by building an adaptive system using C++ and advanced
                Data Structures, enabling personalised learning pathways.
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
