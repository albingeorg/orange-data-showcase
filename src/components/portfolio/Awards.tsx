import { Trophy, Calendar } from "lucide-react";

type Award = {
  emoji: string;
  title: string;
  org: string;
  year: string;
  detail: string;
  image?: string; // optional — drop in '/src/assets/award-name.jpg' or imported asset
};

const awards: Award[] = [
  {
    emoji: "🏆",
    title: "Dean's List Award",
    org: "Bennett University",
    year: "2022 – 2024",
    detail:
      "Recognised for academic excellence in Semesters 1, 2, 4 and 5 — top students across the university.",
    // image: deansListImg,
  },
  {
    emoji: "🥇",
    title: "Winner — Blockchain & Cybersecurity Track",
    org: "Bennett University Tech Showcase",
    year: "2024",
    detail:
      "Secured first position in the Blockchain and Cybersecurity category at the annual university tech showcase.",
    // image: blockchainWinImg,
  },
  {
    emoji: "🌟",
    title: "Project Showcase Selection",
    org: "Bennett University",
    year: "2023 & 2024",
    detail:
      "Selected among top projects out of 2,500+ students to present before industry experts — two consecutive years.",
    // image: showcaseImg,
  },
];

export default function Awards() {
  return (
    <section
      id="awards"
      className="section-pad"
      style={{ background: "hsl(var(--section-warm))" }}
    >
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-divider mx-auto mb-4 reveal" />
          <h2
            className="text-4xl md:text-5xl font-bold reveal delay-100"
            style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.1 }}
          >
            Honors &amp; <span className="gradient-text">Awards</span>
          </h2>
          <p
            className="mt-3 text-base max-w-md mx-auto reveal delay-200"
            style={{ color: "hsl(var(--muted-foreground))" }}
          >
            Recognitions earned across academics, hackathons, and showcases.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {awards.map((a, i) => (
            <article
              key={i}
              className={`group relative overflow-hidden rounded-2xl border bg-card flex flex-col reveal delay-${(i * 100) + 100}`}
              style={{
                borderColor: "hsl(var(--border))",
                boxShadow: "0 2px 12px hsl(var(--brand-orange) / 0.06)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 12px 36px hsl(var(--brand-orange) / 0.18)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 2px 12px hsl(var(--brand-orange) / 0.06)";
              }}
            >
              {/* Image / placeholder cover */}
              <div
                className="relative w-full aspect-[16/10] overflow-hidden"
                style={{
                  background: a.image
                    ? "transparent"
                    : "linear-gradient(135deg, hsl(var(--brand-orange-light)), hsl(var(--brand-orange) / 0.15))",
                }}
              >
                {a.image ? (
                  <img
                    src={a.image}
                    alt={a.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    {/* Decorative pattern */}
                    <div
                      className="absolute inset-0 opacity-30"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 20% 30%, hsl(var(--brand-amber) / 0.4) 0%, transparent 40%), radial-gradient(circle at 80% 70%, hsl(var(--brand-orange) / 0.3) 0%, transparent 45%)",
                      }}
                    />
                    <span className="relative text-6xl drop-shadow-sm">{a.emoji}</span>
                  </div>
                )}

                {/* Year ribbon */}
                <div
                  className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md"
                  style={{
                    background: "hsl(0 0% 100% / 0.9)",
                    color: "hsl(var(--brand-orange-dark))",
                    border: "1px solid hsl(var(--brand-orange) / 0.2)",
                  }}
                >
                  <Calendar size={11} />
                  {a.year}
                </div>

                {/* Emoji badge when image is present */}
                {a.image && (
                  <div
                    className="absolute bottom-3 left-3 w-11 h-11 rounded-xl flex items-center justify-center text-2xl backdrop-blur-md"
                    style={{
                      background: "hsl(0 0% 100% / 0.92)",
                      border: "1px solid hsl(var(--brand-orange) / 0.2)",
                      boxShadow: "0 4px 12px hsl(0 0% 0% / 0.08)",
                    }}
                  >
                    {a.emoji}
                  </div>
                )}
              </div>

              {/* Body */}
              <div className="p-5 flex flex-col flex-1">
                <h3
                  className="font-bold text-base leading-snug mb-1"
                  style={{ color: "hsl(var(--foreground))" }}
                >
                  {a.title}
                </h3>
                <p
                  className="text-xs font-semibold mb-3 inline-flex items-center gap-1.5"
                  style={{ color: "hsl(var(--brand-orange))" }}
                >
                  <Trophy size={11} /> {a.org}
                </p>
                <p
                  className="text-sm leading-relaxed flex-1"
                  style={{ color: "hsl(var(--foreground) / 0.68)" }}
                >
                  {a.detail}
                </p>
              </div>

              {/* Bottom accent bar */}
              <div
                className="h-1 w-full"
                style={{
                  background:
                    "linear-gradient(90deg, hsl(var(--brand-orange)), hsl(var(--brand-amber)))",
                }}
              />
            </article>
          ))}
        </div>

        {/* Helper note */}
        <p
          className="text-center text-xs mt-8 reveal delay-400"
          style={{ color: "hsl(var(--muted-foreground))" }}
        >
          💡 Tip: drop image paths into each award&apos;s <code className="px-1.5 py-0.5 rounded bg-white/60 text-[11px]">image</code> field to replace the placeholder covers.
        </p>
      </div>
    </section>
  );
}
