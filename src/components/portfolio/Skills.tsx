const skillGroups = [
  {
    category: "Languages",
    icon: "⌨️",
    skills: ["Python", "C++"],
  },
  {
    category: "Machine Learning",
    icon: "🧠",
    skills: [
      "TensorFlow",
      "NLP",
      "Hugging Face",
      "FAISS",
      "Pinecone",
      "LangChain",
      "LlamaIndex",
    ],
  },
  {
    category: "Web Development",
    icon: "🌐",
    skills: ["HTML", "CSS", "JavaScript", "Flask", "FastAPI", "MySQL", "MongoDB"],
  },
  {
    category: "Data Analytics",
    icon: "📊",
    skills: ["Power BI", "Excel", "Pandas", "NumPy"],
  },
  {
    category: "Big Data",
    icon: "🔧",
    skills: ["Hadoop", "PySpark", "Hive", "Pig"],
  },
  {
    category: "Tools & Others",
    icon: "🛠️",
    skills: ["Git", "GitHub", "Jupyter", "LaTeX", "JIRA", "Streamlit"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-pad bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14">
          <div className="section-divider mx-auto mb-4 reveal" />
          <h2
            className="text-4xl md:text-5xl font-bold reveal delay-100"
            style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.1 }}
          >
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p
            className="mt-3 text-base max-w-md mx-auto reveal delay-200"
            style={{ color: "hsl(var(--muted-foreground))" }}
          >
            A full-stack data skill set — from raw data to deployed models.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => (
            <div
              key={group.category}
              className={`portfolio-card reveal delay-${Math.min(i * 100 + 100, 500)}`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="font-semibold text-sm">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft skills */}
        <div className="mt-10 portfolio-card reveal delay-300">
          <h3 className="font-semibold text-sm mb-4">💡 Soft Skills</h3>
          <div className="flex flex-wrap gap-2">
            {[
              "Leadership",
              "Event Management",
              "Technical Writing",
              "Public Speaking",
              "Time Management",
            ].map((s) => (
              <span
                key={s}
                className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium border"
                style={{
                  borderColor: "hsl(var(--border))",
                  color: "hsl(var(--foreground) / 0.7)",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
