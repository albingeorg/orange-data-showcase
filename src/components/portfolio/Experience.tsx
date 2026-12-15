import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Data Scientist",
    company: "FloData Analytics",
    type: "Onsite · New Delhi",
    period: "Mar 2026 – Present",
    bullets: [
      "Architected a production-grade Text-to-SQL platform enabling non-technical stakeholders to query large-scale real-estate databases, reducing SQL dependency by 90%.",
      "Engineered a schema-aware SQL generation engine using LangGraph, vector retrieval, and multi-model orchestration, improving query accuracy by 70% while minimizing execution failures.",
      "Developed an MCP (Model Context Protocol) server exposing property valuation models through reusable APIs, reducing downstream integration effort by 60%.",
      "Developed predictive valuation models across 6+ cities, enabling investment analysis over thousands of property records with scalable ML pipelines.",
      "Integrated predictive models, PostGIS geospatial features, and locality intelligence to generate location-aware price forecasts and rental insights in under 5 seconds.",
      "Automated end-to-end analytics reporting workflows, reducing manual analysis effort by 80% and shortening reporting time from hours to seconds.",
      "Fine-tuned Qwen LLMs for political analytics, improving voter-segmentation quality and downstream election outcome prediction.",
    ],
    tags: ["Text-to-SQL", "LangGraph", "MCP", "PostGIS", "LLM Fine-Tuning", "Predictive Modeling"],
  },
  {
    role: "Data Scientist Intern",
    company: "FloData Analytics",
    type: "Onsite · New Delhi",
    period: "Sep 2025 – Mar 2026",
    bullets: [
      "Built a production document intelligence pipeline covering OCR, page classification, entity extraction, validation, and schema mapping, reducing manual digitization effort by 85%.",
      "Developed AWS Bedrock-powered extraction workflows to identify ownership records, transaction histories, legal documents, and property metadata from large scanned repositories.",
      "Engineered an AI-powered records analytics assistant supporting semantic search, summarization, geospatial lookup, and natural-language querying, reducing information retrieval time by 90%.",
      "Optimized ingestion and transformation pipelines using AWS S3, PostgreSQL, LangGraph, and Python, decreasing document processing turnaround time by 75%.",
      "Built Random Forest-based property valuation models using geospatial feature engineering and locality clustering to improve real-estate price forecasting across Delhi-NCR.",
    ],
    tags: ["AWS Bedrock", "AWS S3", "OCR", "PostgreSQL", "LangGraph", "Random Forest"],
  },
  {
    role: "Machine Learning Intern",
    company: "NIC — National Informatics Centre",
    type: "Onsite · New Delhi",
    period: "Jun 2025 – Jul 2025",
    bullets: [
      "Developed and deployed a CNN-based pothole detection system through a Flask dashboard, enabling real-time inference and reducing manual road inspection effort by 60%.",
      "Led the end-to-end ML lifecycle including data collection, preprocessing, model training, evaluation, and deployment for real-time road condition monitoring.",
    ],
    tags: ["CNN", "Computer Vision", "Flask", "Deployment"],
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
