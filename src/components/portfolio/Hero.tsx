import heroBg from "@/assets/hero-bg.jpg";
import profileAsset from "@/assets/profile.png.asset.json";
import { Github, Linkedin, Mail, ChevronDown, Code2 } from "lucide-react";

export default function Hero() {
  const scrollDown = () =>
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, hsl(24 95% 53% / 0.06) 0%, hsl(0 0% 100%) 50%, hsl(38 92% 50% / 0.05) 100%)",
          }}
        />
        <img
          src={heroBg}
          alt=""
          className="absolute bottom-0 left-0 w-full opacity-15 object-cover h-64 pointer-events-none select-none"
        />
      </div>

      <div className="container mx-auto px-6 pt-24 pb-28 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16 max-w-5xl mx-auto">

          {/* ── Left: Text content ── */}
          <div className="flex-1 min-w-0">
            {/* Label */}
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold mb-6 reveal"
              style={{
                background: "hsl(var(--brand-orange-light))",
                color: "hsl(var(--brand-orange-dark))",
                border: "1px solid hsl(var(--brand-orange) / 0.25)",
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: "hsl(var(--brand-orange))" }}
              />
              Open to Opportunities · AI/ML Engineer
            </div>

            {/* Name */}
            <h1
              className="font-bold mb-4 reveal delay-100"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2.8rem, 5vw, 4.5rem)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
              }}
            >
              Albin{" "}
              <span className="gradient-text">George</span>
            </h1>

            {/* Tagline */}
            <p
              className="text-xl md:text-2xl font-light mb-6 reveal delay-200"
              style={{ color: "hsl(var(--muted-foreground))" }}
            >
              Data Scientist · AI/ML Engineer · LLM Builder
            </p>

            {/* Bio */}
            <p
              className="text-base md:text-lg leading-relaxed mb-8 max-w-xl reveal delay-300"
              style={{ color: "hsl(var(--foreground) / 0.7)" }}
            >
              B.Tech CSE student at Bennett University (GPA 9.58 / 10) specialising
              in machine learning, RAG pipelines, and scalable data engineering.
              Previously interned at NIC & Celebel Technology.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-10 reveal delay-400">
              <a href="#projects" className="btn-primary">
                View Projects
              </a>
              <a
                href="https://github.com/albingeorg"
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
              >
                <Github size={16} /> GitHub
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-5 reveal delay-500">
              {[
                {
                  icon: <Github size={18} />,
                  href: "https://github.com/albingeorg",
                  label: "GitHub",
                },
                {
                  icon: <Linkedin size={18} />,
                  href: "https://www.linkedin.com/in/georgealbin",
                  label: "LinkedIn",
                },
                {
                  icon: <Mail size={18} />,
                  href: "mailto:georgealbin58@gmail.com",
                  label: "Email",
                },
                {
                  icon: <Code2 size={18} />,
                  href: "https://leetcode.com/u/albinwise/",
                  label: "LeetCode",
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="transition-all duration-200 hover:scale-110"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "hsl(var(--brand-orange))")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "hsl(var(--muted-foreground))")
                  }
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ── Right: Cutout profile photo with floating animation ── */}
          <div className="flex-shrink-0 reveal delay-200">
            <div className="relative w-64 h-72 md:w-80 md:h-96 lg:w-96 lg:h-[28rem]">
              {/* Backdrop blob */}
              <div
                className="absolute inset-0 rounded-[45%_55%_50%_50%/50%_45%_55%_50%] photo-blob"
                style={{
                  background:
                    "radial-gradient(circle at 30% 30%, hsl(var(--brand-orange) / 0.9), hsl(var(--brand-amber) / 0.7) 55%, hsl(var(--brand-orange-light)) 100%)",
                  boxShadow:
                    "0 30px 80px -20px hsl(var(--brand-orange) / 0.45)",
                }}
              />

              {/* Spinning conic ring */}
              <div
                className="absolute -inset-3 rounded-full opacity-30 photo-ring pointer-events-none"
                style={{
                  background:
                    "conic-gradient(from 0deg, hsl(var(--brand-orange)), transparent 35%, hsl(var(--brand-amber)) 65%, transparent 100%)",
                  filter: "blur(18px)",
                }}
              />

              {/* Orbiting dots */}
              <div className="absolute inset-0 photo-orbit pointer-events-none">
                <span
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full"
                  style={{ background: "hsl(var(--brand-orange))", boxShadow: "0 0 12px hsl(var(--brand-orange))" }}
                />
                <span
                  className="absolute bottom-4 right-2 w-2 h-2 rounded-full"
                  style={{ background: "hsl(var(--brand-amber))", boxShadow: "0 0 10px hsl(var(--brand-amber))" }}
                />
                <span
                  className="absolute top-1/3 -left-1 w-2.5 h-2.5 rounded-full"
                  style={{ background: "hsl(var(--brand-orange))", boxShadow: "0 0 10px hsl(var(--brand-orange))" }}
                />
              </div>

              {/* Cutout photo (floating) */}
              <img
                src={profilePhoto}
                alt="Albin George"
                draggable={false}
                className="relative z-10 w-full h-full object-contain object-bottom photo-float pointer-events-none select-none"
                style={{ filter: "drop-shadow(0 20px 30px hsl(var(--brand-orange) / 0.35))" }}
              />

              {/* Floating chips */}
              <div
                className="absolute left-0 top-10 z-20 rounded-xl px-3 py-1.5 text-xs font-semibold bg-white shadow-lg chip-float-a"
                style={{
                  color: "hsl(var(--brand-orange-dark))",
                  border: "1px solid hsl(var(--brand-orange) / 0.25)",
                }}
              >
                ⚡ AI / ML
              </div>
              <div
                className="absolute right-0 bottom-16 z-20 rounded-xl px-3 py-1.5 text-xs font-semibold bg-white shadow-lg chip-float-b"
                style={{
                  color: "hsl(var(--brand-orange-dark))",
                  border: "1px solid hsl(var(--brand-orange) / 0.25)",
                }}
              >
                🧠 LLM · RAG
              </div>
            </div>
          </div>



        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-border bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-6 py-4 grid grid-cols-3 gap-6 text-center">
          {[
            { val: "9.58", label: "GPA / 10" },
            { val: "3+", label: "Projects Shipped" },
            { val: "Dean's List", label: "4× Semesters" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-xl font-bold gradient-text">{s.val}</div>
              <div
                className="text-xs font-medium"
                style={{ color: "hsl(var(--muted-foreground))" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={scrollDown}
        className="absolute right-8 bottom-20 hidden md:flex flex-col items-center gap-1 text-xs font-medium transition-opacity hover:opacity-70"
        style={{ color: "hsl(var(--muted-foreground))" }}
      >
        <span style={{ writingMode: "vertical-lr" }}>Scroll</span>
        <ChevronDown size={14} className="animate-bounce" />
      </button>
    </section>
  );
}
