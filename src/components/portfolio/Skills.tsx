const skillGroups = [
  {
    category: "Languages",
    icon: "⌨️",
    skills: [
      { name: "Python", logo: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "C++", logo: "https://cdn.simpleicons.org/cplusplus/00599C" },
    ],
    color: "from-orange-400 to-amber-400",
  },
  {
    category: "Machine Learning",
    icon: "🧠",
    skills: [
      { name: "TensorFlow", logo: "https://cdn.simpleicons.org/tensorflow/FF6F00" },
      { name: "NLP", logo: null },
      { name: "Hugging Face", logo: null },
      { name: "FAISS", logo: null },
      { name: "Pinecone", logo: null },
      { name: "LangChain", logo: null },
      { name: "LlamaIndex", logo: null },
    ],
    color: "from-orange-500 to-orange-400",
  },
  {
    category: "Web Development",
    icon: "🌐",
    skills: [
      { name: "HTML", logo: "https://cdn.simpleicons.org/html5/E34F26" },
      { name: "CSS", logo: "https://cdn.simpleicons.org/css3/1572B6" },
      { name: "JavaScript", logo: "https://cdn.simpleicons.org/javascript/F7DF1E" },
      { name: "Flask", logo: "https://cdn.simpleicons.org/flask/000000" },
      { name: "FastAPI", logo: "https://cdn.simpleicons.org/fastapi/009688" },
      { name: "MySQL", logo: "https://cdn.simpleicons.org/mysql/4479A1" },
      { name: "MongoDB", logo: "https://cdn.simpleicons.org/mongodb/47A248" },
    ],
    color: "from-amber-500 to-orange-400",
  },
  {
    category: "Data Analytics",
    icon: "📊",
    skills: [
      { name: "Power BI", logo: "https://cdn.simpleicons.org/powerbi/F2C811" },
      { name: "Excel", logo: "https://cdn.simpleicons.org/microsoftexcel/217346" },
      { name: "Pandas", logo: "https://cdn.simpleicons.org/pandas/150458" },
      { name: "NumPy", logo: "https://cdn.simpleicons.org/numpy/013243" },
    ],
    color: "from-orange-400 to-amber-500",
  },
  {
    category: "Big Data",
    icon: "🔧",
    skills: [
      { name: "Hadoop", logo: null },
      { name: "PySpark", logo: "https://cdn.simpleicons.org/apachespark/E25A1C" },
      { name: "Hive", logo: null },
      { name: "Pig", logo: null },
    ],
    color: "from-amber-400 to-orange-500",
  },
  {
    category: "Tools & Others",
    icon: "🛠️",
    skills: [
      { name: "Git", logo: "https://cdn.simpleicons.org/git/F05032" },
      { name: "GitHub", logo: "https://cdn.simpleicons.org/github/181717" },
      { name: "Jupyter", logo: "https://cdn.simpleicons.org/jupyter/F37626" },
      { name: "LaTeX", logo: "https://cdn.simpleicons.org/latex/008080" },
      { name: "JIRA", logo: "https://cdn.simpleicons.org/jira/0052CC" },
      { name: "Streamlit", logo: "https://cdn.simpleicons.org/streamlit/FF4B4B" },
    ],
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

function SkillPill({ skill }: { skill: { name: string; logo: string | null } }) {
  return (
    <span
      className="skill-badge group/pill flex items-center gap-1.5 transition-all duration-200 hover:scale-105"
      style={{
        boxShadow: "0 1px 4px hsl(var(--brand-orange) / 0.08)",
      }}
    >
      {skill.logo ? (
        <img
          src={skill.logo}
          alt={skill.name}
          className="w-3.5 h-3.5 object-contain flex-shrink-0"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
        />
      ) : (
        <span className="w-3.5 h-3.5 rounded-sm flex-shrink-0 flex items-center justify-center text-[8px]"
          style={{ background: "hsl(var(--brand-orange) / 0.2)", color: "hsl(var(--brand-orange))" }}>
          ✦
        </span>
      )}
      {skill.name}
    </span>
  );
}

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
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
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
                  {/* Logo strip for skills that have logos */}
                  <div className="flex -space-x-1.5">
                    {group.skills.filter(s => s.logo).slice(0, 4).map((s) => (
                      <div
                        key={s.name}
                        className="w-6 h-6 rounded-full border-2 bg-white flex items-center justify-center"
                        style={{ borderColor: "hsl(var(--background))" }}
                        title={s.name}
                      >
                        <img
                          src={s.logo!}
                          alt={s.name}
                          className="w-3.5 h-3.5 object-contain"
                          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skill badges with logos */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <SkillPill key={skill.name} skill={skill} />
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
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium border transition-all duration-200 cursor-default hover:scale-105"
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
