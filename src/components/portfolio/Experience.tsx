import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Data Engineer Intern",
    company: "Celebel Technology",
    type: "Remote",
    period: "Jun 2025 – Aug 2025",
    bullets: [
      "Worked with real-world data pipelines, optimising transformations using PySpark.",
      "Contributed to ML model deployment workflows at scale.",
    ],
    tags: ["PySpark", "Data Pipelines", "ML Deployment"],
  },
  {
    role: "Machine Learning Intern",
    company: "NIC — National Informatics Centre",
    type: "Onsite",
    period: "Jun 2025 – Jul 2025",
    bullets: [
      "Implemented a CNN-based computer vision model to detect potholes from road surface images.",
      "Deployed ML models into a Flask-based government reporting dashboard for scalable inference.",
      "Collaborated with NIC mentors to optimise model accuracy and integrate AI into production.",
    ],
    tags: ["CNN", "Computer Vision", "Flask", "Government AI"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-pad"
      style={{ background: "hsl(var(--section-warm))" }}
    >
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-14">
          <div className="section-divider mx-auto mb-4 reveal" />
          <h2
            className="text-4xl md:text-5xl font-bold reveal delay-100"
            style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.1 }}
          >
            Work <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className={`timeline-item reveal delay-${i * 200 + 100}`}
            >
              <div className="timeline-dot" />
              <div className="portfolio-card ml-4">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                  <div>
                    <h3 className="font-semibold">{exp.role}</h3>
                    <p
                      className="text-sm font-medium mt-0.5"
                      style={{ color: "hsl(var(--brand-orange))" }}
                    >
                      {exp.company}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className="text-xs px-2 py-1 rounded-full font-medium"
                      style={{
                        background: "hsl(var(--brand-orange-light))",
                        color: "hsl(var(--brand-orange-dark))",
                      }}
                    >
                      {exp.type}
                    </span>
                    <p
                      className="text-xs mt-1"
                      style={{ color: "hsl(var(--muted-foreground))" }}
                    >
                      {exp.period}
                    </p>
                  </div>
                </div>
                <ul className="space-y-1.5 mb-4">
                  {exp.bullets.map((b, j) => (
                    <li
                      key={j}
                      className="text-sm flex gap-2"
                      style={{ color: "hsl(var(--foreground) / 0.72)" }}
                    >
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: "hsl(var(--brand-orange))" }}
                      />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((t) => (
                    <span key={t} className="skill-badge text-xs">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Volunteer */}
        <div className="mt-14">
          <h3
            className="text-xl font-semibold mb-6 reveal"
            style={{ color: "hsl(var(--brand-orange))" }}
          >
            Volunteer & Leadership
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                role: "Co-Head Management",
                org: "GFG Club — Bennett University",
                impact: "Impacted 3,000+ students with technical training",
                period: "Sep 2022 – May 2024",
              },
              {
                role: "Co-Head Management",
                org: "ACM Club — Bennett University",
                impact: "Organised workshops reaching 1,000+ junior researchers",
                period: "Sep 2022 – May 2024",
              },
            ].map((v, i) => (
              <div
                key={i}
                className={`portfolio-card reveal delay-${i * 100 + 200}`}
              >
                <p className="font-semibold text-sm">{v.role}</p>
                <p
                  className="text-sm font-medium mt-0.5 mb-1"
                  style={{ color: "hsl(var(--brand-orange))" }}
                >
                  {v.org}
                </p>
                <p
                  className="text-xs mb-2"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                >
                  {v.period}
                </p>
                <p
                  className="text-xs"
                  style={{ color: "hsl(var(--foreground) / 0.65)" }}
                >
                  {v.impact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
