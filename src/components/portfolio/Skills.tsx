import { Sparkles, ArrowRight, LayoutGrid } from "lucide-react";

type Skill = { name: string; logo: string | null };

const allSkills: Skill[] = [
  { name: "Python", logo: "https://cdn.simpleicons.org/python/3776AB" },
  { name: "C++", logo: "https://cdn.simpleicons.org/cplusplus/00599C" },
  { name: "TensorFlow", logo: "https://cdn.simpleicons.org/tensorflow/FF6F00" },
  { name: "Hugging Face", logo: "https://cdn.simpleicons.org/huggingface/FFD21E" },
  { name: "LangChain", logo: "https://cdn.simpleicons.org/langchain/1C3C3C" },
  { name: "Pinecone", logo: "https://cdn.simpleicons.org/pinecone/111111" },
  { name: "Power BI", logo: "https://cdn.simpleicons.org/powerbi/F2C811" },
  { name: "Excel", logo: "https://cdn.simpleicons.org/microsoftexcel/217346" },
  { name: "Pandas", logo: "https://cdn.simpleicons.org/pandas/150458" },
  { name: "NumPy", logo: "https://cdn.simpleicons.org/numpy/013243" },
  { name: "Hadoop", logo: "https://cdn.simpleicons.org/apachehadoop/66CCFF" },
  { name: "PySpark", logo: "https://cdn.simpleicons.org/apachespark/E25A1C" },
  { name: "NLP", logo: null },
  { name: "FAISS", logo: null },
  { name: "LlamaIndex", logo: null },
  { name: "Hive", logo: null },
  { name: "Pig", logo: null },
];

const rowTwo: Skill[] = [
  { name: "HTML", logo: "https://cdn.simpleicons.org/html5/E34F26" },
  { name: "CSS", logo: "https://cdn.simpleicons.org/css3/1572B6" },
  { name: "JavaScript", logo: "https://cdn.simpleicons.org/javascript/F7DF1E" },
  { name: "Flask", logo: "https://cdn.simpleicons.org/flask/000000" },
  { name: "FastAPI", logo: "https://cdn.simpleicons.org/fastapi/009688" },
  { name: "MySQL", logo: "https://cdn.simpleicons.org/mysql/4479A1" },
  { name: "MongoDB", logo: "https://cdn.simpleicons.org/mongodb/47A248" },
  { name: "Git", logo: "https://cdn.simpleicons.org/git/F05032" },
  { name: "GitHub", logo: "https://cdn.simpleicons.org/github/181717" },
  { name: "Jupyter", logo: "https://cdn.simpleicons.org/jupyter/F37626" },
  { name: "LaTeX", logo: "https://cdn.simpleicons.org/latex/008080" },
  { name: "JIRA", logo: "https://cdn.simpleicons.org/jira/0052CC" },
  { name: "Streamlit", logo: "https://cdn.simpleicons.org/streamlit/FF4B4B" },
];

const softSkills = [
  { label: "Leadership", icon: "🎯" },
  { label: "Event Management", icon: "📅" },
  { label: "Technical Writing", icon: "✍️" },
  { label: "Public Speaking", icon: "🎤" },
  { label: "Time Management", icon: "⏱️" },
];

function SkillTile({ skill }: { skill: Skill }) {
  return (
    <div className="flex flex-col items-center gap-3 mx-4 md:mx-6 shrink-0 group">
      <div
        className="w-20 h-20 md:w-24 md:h-24 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:-translate-y-1"
        style={{
          background: "hsl(var(--card))",
          border: "1px solid hsl(var(--border))",
          boxShadow: "0 4px 14px hsl(var(--brand-orange) / 0.08)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = "hsl(var(--brand-orange) / 0.5)";
          (e.currentTarget as HTMLElement).style.boxShadow = "0 10px 24px hsl(var(--brand-orange) / 0.18)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = "hsl(var(--border))";
          (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 14px hsl(var(--brand-orange) / 0.08)";
        }}
      >
        {skill.logo ? (
          <img
            src={skill.logo}
            alt={skill.name}
            className="w-11 h-11 md:w-12 md:h-12 object-contain transition-transform duration-300 group-hover:scale-110"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
        ) : (
          <div
            className="w-11 h-11 rounded-lg flex items-center justify-center text-sm font-bold"
            style={{ background: "hsl(var(--brand-orange-light))", color: "hsl(var(--brand-orange-dark))" }}
          >
            {skill.name.slice(0, 2).toUpperCase()}
          </div>
        )}
      </div>
      <span className="text-sm font-medium whitespace-nowrap" style={{ color: "hsl(var(--foreground))" }}>
        {skill.name}
      </span>
    </div>
  );
}

function MarqueeRow({ skills, direction }: { skills: Skill[]; direction: "left" | "right" }) {
  const doubled = [...skills, ...skills];
  const anim = direction === "left" ? "animate-marquee-left" : "animate-marquee-right";
  return (
    <div className="relative overflow-hidden py-4 group">
      <div className={`flex w-max ${anim} group-hover:[animation-play-state:paused]`}>
        {doubled.map((s, i) => (
          <SkillTile key={`${s.name}-${i}`} skill={s} />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad" style={{ background: "hsl(var(--section-warm))" }}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <div className="section-divider mx-auto mb-4 reveal" />
          <h2
            className="text-4xl md:text-5xl font-bold reveal delay-100"
            style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.1 }}
          >
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="mt-3 text-base max-w-md mx-auto reveal delay-200" style={{ color: "hsl(var(--muted-foreground))" }}>
            A full-stack data skill set — from raw data to deployed models.
          </p>
        </div>

        <div
          className="relative reveal delay-200 rounded-2xl py-4"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <MarqueeRow skills={allSkills} direction="left" />
          <MarqueeRow skills={rowTwo} direction="right" />
        </div>

        <div
          className="mt-12 rounded-2xl p-6 md:p-8 reveal delay-300"
          style={{
            background: "linear-gradient(135deg, hsl(var(--brand-orange) / 0.08), hsl(var(--brand-amber) / 0.06))",
            border: "1px solid hsl(var(--brand-orange) / 0.15)",
          }}
        >
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
            <div className="flex items-center gap-3 md:border-r md:pr-8" style={{ borderColor: "hsl(var(--border))" }}>
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                style={{ background: "hsl(var(--brand-orange-light))" }}
              >
                <LayoutGrid className="w-6 h-6" style={{ color: "hsl(var(--brand-orange-dark))" }} />
              </div>
              <div>
                <h4 className="font-semibold text-sm" style={{ color: "hsl(var(--foreground))" }}>
                  Soft Skills
                </h4>
                <p className="text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>
                  Beyond the code
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {softSkills.map((s) => (
                <span
                  key={s.label}
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium border transition-all duration-200 cursor-default hover:scale-105"
                  style={{
                    borderColor: "hsl(var(--brand-orange) / 0.25)",
                    color: "hsl(var(--brand-orange-dark))",
                    background: "hsl(var(--card))",
                  }}
                >
                  <span>{s.icon}</span>
                  {s.label}
                </span>
              ))}
            </div>

            <div className="md:ml-auto flex items-center gap-2 text-xs font-medium" style={{ color: "hsl(var(--brand-orange-dark))" }}>
              <Sparkles className="w-4 h-4" />
              <span>Always learning new tools</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
