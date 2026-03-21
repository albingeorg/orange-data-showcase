const skillGroups = [
  {
    category: "Languages",
    icon: "⌨️",
    skills: ["Python", "C++"],
    color: "from-orange-400 to-amber-400",
  },
  {
    category: "Machine Learning",
    icon: "🧠",
    skills: ["TensorFlow", "NLP", "Hugging Face", "FAISS", "Pinecone", "LangChain", "LlamaIndex"],
    color: "from-orange-500 to-orange-400",
  },
  {
    category: "Web Development",
    icon: "🌐",
    skills: ["HTML", "CSS", "JavaScript", "Flask", "FastAPI", "MySQL", "MongoDB"],
    color: "from-amber-500 to-orange-400",
  },
  {
    category: "Data Analytics",
    icon: "📊",
    skills: ["Power BI", "Excel", "Pandas", "NumPy"],
    color: "from-orange-400 to-amber-500",
  },
  {
    category: "Big Data",
    icon: "🔧",
    skills: ["Hadoop", "PySpark", "Hive", "Pig"],
    color: "from-amber-400 to-orange-500",
  },
  {
    category: "Tools & Others",
    icon: "🛠️",
    skills: ["Git", "GitHub", "Jupyter", "LaTeX", "JIRA", "Streamlit"],
    color: "from-orange-500 to-amber-400",
  },
];

const softSkills = [
  { label: "Leadership", icon: "🎯" },
  { label: "Event Management", icon: "📅" },
  { label: "Technical Writing", icon: "✍️" },
  { label: "Public Speaking", icon: "🎤" },
  { label: "Time Management", icon: "⏱️" },
];

export default function Skills() {
  return (
    <section id="skills" className="section-pad" style={{ background: "hsl(var(--section-warm))" }}>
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

        {/* Skill Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => (
            <div
              key={group.category}
              className="reveal group relative overflow-hidden rounded-2xl border"
              style={{
                background: "hsl(var(--card))",
                borderColor: "hsl(var(--border))",
                transitionDelay: `${i * 80}ms`,
                boxShadow: "0 2px 12px hsl(var(--brand-orange) / 0.06)",
                transition: "box-shadow 0.3s ease, transform 0.3s ease",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px hsl(var(--brand-orange) / 0.16)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px hsl(var(--brand-orange) / 0.06)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              {/* Top accent bar */}
              <div
                className="h-1 w-full"
                style={{
                  background: "linear-gradient(90deg, hsl(var(--brand-orange)), hsl(var(--brand-amber)))",
                }}
              />

              <div className="p-6">
                {/* Category header */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                    style={{ background: "hsl(var(--brand-orange-light))" }}
                  >
                    {group.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm" style={{ color: "hsl(var(--foreground))" }}>
                      {group.category}
                    </h3>
                    <p className="text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>
                      {group.skills.length} skills
                    </p>
                  </div>
                </div>

                {/* Skill badges */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="skill-badge">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills Banner */}
        <div
          className="mt-8 rounded-2xl p-6 reveal delay-300"
          style={{
            background: "linear-gradient(135deg, hsl(var(--brand-orange) / 0.08), hsl(var(--brand-amber) / 0.06))",
            border: "1px solid hsl(var(--brand-orange) / 0.15)",
          }}
        >
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 mr-2">
              <span className="text-lg">💡</span>
              <span className="text-sm font-semibold" style={{ color: "hsl(var(--foreground))" }}>
                Soft Skills
              </span>
            </div>
            <div className="w-px h-6 hidden sm:block" style={{ background: "hsl(var(--border))" }} />
            <div className="flex flex-wrap gap-2">
              {softSkills.map((s) => (
                <span
                  key={s.label}
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium border transition-all duration-200 cursor-default"
                  style={{
                    borderColor: "hsl(var(--brand-orange) / 0.25)",
                    color: "hsl(var(--brand-orange-dark))",
                    background: "hsl(var(--card))",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = "hsl(var(--brand-orange-light))";
                    (e.currentTarget as HTMLElement).style.borderColor = "hsl(var(--brand-orange) / 0.4)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = "hsl(var(--card))";
                    (e.currentTarget as HTMLElement).style.borderColor = "hsl(var(--brand-orange) / 0.25)";
                  }}
                >
                  <span>{s.icon}</span>
                  {s.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
