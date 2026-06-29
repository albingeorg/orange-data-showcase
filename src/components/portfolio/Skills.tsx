import { useState } from "react";
import { Sparkles, ArrowRight, Code2 } from "lucide-react";

const skillGroups = [
  {
    category: "Programming & Machine Learning",
    icon: "🧠",
    skills: [
      { name: "Python", logo: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "C++", logo: "https://cdn.simpleicons.org/cplusplus/00599C" },
      { name: "TensorFlow", logo: "https://cdn.simpleicons.org/tensorflow/FF6F00" },
      { name: "NLP", logo: null },
      { name: "Hugging Face", logo: "https://cdn.simpleicons.org/huggingface/FFD21E" },
      { name: "FAISS", logo: null },
      { name: "Pinecone", logo: "https://cdn.simpleicons.org/pinecone/111111" },
      { name: "LangChain", logo: "https://cdn.simpleicons.org/langchain/1C3C3C" },
      { name: "LlamaIndex", logo: null },
    ],
  },
  {
    category: "Data, Analytics & Big Data",
    icon: "📊",
    skills: [
      { name: "Power BI", logo: "https://cdn.simpleicons.org/powerbi/F2C811" },
      { name: "Excel", logo: "https://cdn.simpleicons.org/microsoftexcel/217346" },
      { name: "Pandas", logo: "https://cdn.simpleicons.org/pandas/150458" },
      { name: "NumPy", logo: "https://cdn.simpleicons.org/numpy/013243" },
      { name: "Hadoop", logo: "https://cdn.simpleicons.org/apachehadoop/66CCFF" },
      { name: "PySpark", logo: "https://cdn.simpleicons.org/apachespark/E25A1C" },
      { name: "Hive", logo: null },
      { name: "Pig", logo: null },
    ],
  },
  {
    category: "Development, Web & Tools",
    icon: "🛠️",
    skills: [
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
    ],
  },
];

const softSkills = [
  { label: "Leadership", icon: "🎯" },
  { label: "Event Management", icon: "📅" },
  { label: "Technical Writing", icon: "✍️" },
  { label: "Public Speaking", icon: "🎤" },
  { label: "Time Management", icon: "⏱️" },
];

function SkillCard({ skill, index }: { skill: { name: string; logo: string | null }; index: number }) {
  return (
    <div
      className="group/card flex-shrink-0 flex items-center gap-3 px-5 py-3 rounded-full border transition-all duration-200 hover:scale-105"
      style={{
        background: "hsl(var(--card))",
        borderColor: "hsl(var(--border))",
        boxShadow: "0 2px 10px hsl(var(--brand-orange) / 0.05)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "hsl(var(--brand-orange) / 0.5)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px hsl(var(--brand-orange) / 0.12)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "hsl(var(--border))";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 10px hsl(var(--brand-orange) / 0.05)";
      }}
    >
      {skill.logo ? (
        <img
          src={skill.logo}
          alt={skill.name}
          className="w-6 h-6 object-contain flex-shrink-0 transition-transform duration-200 group-hover/card:scale-110"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
      ) : (
        <div
          className="w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-bold flex-shrink-0"
          style={{ background: "hsl(var(--brand-orange) / 0.15)", color: "hsl(var(--brand-orange))" }}
        >
          {skill.name.slice(0, 2).toUpperCase()}
        </div>
      )}
      <span className="text-sm font-semibold whitespace-nowrap" style={{ color: "hsl(var(--foreground))" }}>
        {skill.name}
      </span>
    </div>
  );
}

function MarqueeRow({
  group,
  reverse = false,
  speed = 35,
}: {
  group: (typeof skillGroups)[0];
  reverse?: boolean;
  speed?: number;
}) {
  const track = [...group.skills, ...group.skills, ...group.skills, ...group.skills];
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      className="reveal"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Category label */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
          style={{ background: "hsl(var(--brand-orange-light))" }}
        >
          {group.icon}
        </div>
        <h3 className="font-semibold text-base" style={{ color: "hsl(var(--foreground))" }}>
          {group.category}
        </h3>
        <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, hsl(var(--brand-orange) / 0.3), transparent)" }} />
      </div>

      {/* Marquee track with mask */}
      <div
        className="relative overflow-hidden py-2"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
        }}
      >
        <div
          className="flex gap-4 w-max"
          style={{
            animation: `${reverse ? "marquee-reverse" : "marquee"} ${speed}s linear infinite`,
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {track.map((skill, idx) => (
            <SkillCard key={`${skill.name}-${idx}`} skill={skill} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad overflow-hidden" style={{ background: "hsl(var(--section-warm))" }}>
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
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

        {/* Marquee rows */}
        <div className="space-y-10">
          <MarqueeRow group={skillGroups[0]} speed={40} />
          <MarqueeRow group={skillGroups[1]} reverse speed={45} />
          <MarqueeRow group={skillGroups[2]} speed={50} />
        </div>

        {/* Soft Skills + CTA banner */}
        <div
          className="mt-16 rounded-2xl p-6 md:p-8 reveal delay-300"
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
                💡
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
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "hsl(var(--brand-orange-light))";
                    (e.currentTarget as HTMLElement).style.borderColor = "hsl(var(--brand-orange) / 0.4)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "hsl(var(--card))";
                    (e.currentTarget as HTMLElement).style.borderColor = "hsl(var(--brand-orange) / 0.25)";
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

        {/* Code motif */}
        <div className="mt-12 flex justify-center reveal delay-400">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono"
            style={{ background: "hsl(var(--brand-orange-light))", color: "hsl(var(--brand-orange-dark))" }}
          >
            <Code2 className="w-4 h-4" />
            <span>Built with Python, ML, and curiosity</span>
          </div>
        </div>
      </div>
    </section>
  );
}
