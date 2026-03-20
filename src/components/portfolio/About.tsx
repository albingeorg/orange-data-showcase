import { GraduationCap, MapPin, Calendar } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="section-pad"
      style={{ background: "hsl(var(--section-warm))" }}
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <div className="section-divider mb-4 reveal" />
            <h2
              className="text-4xl md:text-5xl font-bold mb-5 reveal delay-100"
              style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.1 }}
            >
              About <span className="gradient-text">Me</span>
            </h2>
            <p
              className="text-base leading-relaxed mb-5 reveal delay-200"
              style={{ color: "hsl(var(--foreground) / 0.72)" }}
            >
              I'm a final-year B.Tech Computer Science student at Bennett University,
              Greater Noida — consistently on the Dean's List with a 9.58 GPA. My
              passion lies at the intersection of machine learning, large language
              models, and production-grade data engineering.
            </p>
            <p
              className="text-base leading-relaxed mb-8 reveal delay-300"
              style={{ color: "hsl(var(--foreground) / 0.72)" }}
            >
              I've deployed real-world ML models at NIC (National Informatics Centre)
              and built data pipelines at Celebel Technology. I love building RAG
              systems, LLM-powered tools, and turning messy data into clear insights.
            </p>

            <div className="flex flex-wrap gap-3 reveal delay-400">
              <span className="skill-badge">
                <MapPin size={12} className="mr-1" /> Greater Noida, India
              </span>
              <span className="skill-badge">
                <Calendar size={12} className="mr-1" /> Sep 2022 – May 2026
              </span>
            </div>
          </div>

          {/* Right — education */}
          <div className="space-y-5 reveal-right delay-200">
            <h3
              className="text-lg font-semibold flex items-center gap-2 mb-6"
              style={{ color: "hsl(var(--brand-orange))" }}
            >
              <GraduationCap size={20} /> Education
            </h3>

            {[
              {
                degree: "B.Tech in Computer Science & Engineering",
                school: "Bennett University",
                location: "Greater Noida, UP",
                period: "Sep 2022 – May 2026",
                gpa: "GPA: 9.58 / 10",
                courses: [
                  "Machine Learning",
                  "AI",
                  "Data Structures",
                  "Databases",
                  "Algorithms",
                ],
              },
              {
                degree: "Central Board of Secondary Education",
                school: "A.S.N Sr. Sec. School",
                location: "Mayur Vihar, New Delhi",
                period: "May 2022",
                gpa: "X: 94.5% · XII: 92.6%",
                courses: [],
              },
            ].map((edu, i) => (
              <div key={i} className="portfolio-card">
                <div className="flex items-start justify-between flex-wrap gap-2 mb-1">
                  <div>
                    <p className="font-semibold text-sm">{edu.degree}</p>
                    <p
                      className="text-sm font-medium mt-0.5"
                      style={{ color: "hsl(var(--brand-orange))" }}
                    >
                      {edu.school}
                    </p>
                  </div>
                  <span
                    className="text-xs font-semibold px-2 py-1 rounded-full"
                    style={{
                      background: "hsl(var(--brand-orange-light))",
                      color: "hsl(var(--brand-orange-dark))",
                    }}
                  >
                    {edu.gpa}
                  </span>
                </div>
                <p
                  className="text-xs mb-3"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                >
                  {edu.location} · {edu.period}
                </p>
                {edu.courses.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {edu.courses.map((c) => (
                      <span key={c} className="skill-badge text-xs">
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
