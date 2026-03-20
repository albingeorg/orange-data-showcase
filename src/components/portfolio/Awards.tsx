import { Trophy } from "lucide-react";

const awards = [
  {
    emoji: "🏆",
    title: "Dean's List Award",
    org: "Bennett University",
    detail:
      "Recognised for academic excellence in Semesters 1, 2, 4 and 5 — top students across the university.",
  },
  {
    emoji: "🥇",
    title: "Winner — Blockchain & Cybersecurity Track",
    org: "Bennett University Tech Showcase 2024",
    detail:
      "Secured first position in the Blockchain and Cybersecurity category at the annual university tech showcase.",
  },
  {
    emoji: "🌟",
    title: "Project Showcase Selection",
    org: "Bennett University — 2023 & 2024",
    detail:
      "Selected among top projects out of 2,500+ students to present before industry experts — two consecutive years.",
  },
];

export default function Awards() {
  return (
    <section
      id="awards"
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
            Honors &amp; <span className="gradient-text">Awards</span>
          </h2>
        </div>

        <div className="space-y-5">
          {awards.map((a, i) => (
            <div
              key={i}
              className={`portfolio-card flex items-start gap-5 reveal delay-${i * 150 + 100}`}
            >
              <span
                className="text-3xl w-14 h-14 flex items-center justify-center rounded-2xl flex-shrink-0"
                style={{ background: "hsl(var(--brand-orange-light))" }}
              >
                {a.emoji}
              </span>
              <div>
                <h3 className="font-bold text-base">{a.title}</h3>
                <p
                  className="text-sm font-medium mt-0.5 mb-2"
                  style={{ color: "hsl(var(--brand-orange))" }}
                >
                  {a.org}
                </p>
                <p
                  className="text-sm"
                  style={{ color: "hsl(var(--foreground) / 0.68)" }}
                >
                  {a.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
