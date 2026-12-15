import heroBg from "@/assets/hero-bg.jpg";
import profileAsset from "@/assets/profile.jpg.asset.json";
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
              "linear-gradient(135deg, hsl(24 95% 53% / 0.12) 0%, hsl(0 0% 100%) 45%, hsl(38 92% 50% / 0.10) 100%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 75% 35%, hsl(24 95% 53% / 0.14) 0%, transparent 45%)",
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
              Data Scientist @ FloData Analytics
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
              Data Scientist with 1+ year of industry experience building
              production-grade LLM, NLP, and ML systems — Text-to-SQL platforms,
              document intelligence pipelines, AI agents, and predictive analytics
              that cut manual effort by up to 90%.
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

          {/* ── Right: Profile photo ── */}
          <div className="flex-shrink-0 self-center reveal delay-200">
            <div
              className="w-60 h-72 sm:w-64 sm:h-80 md:w-72 md:h-96 lg:w-80 lg:h-[26rem] rounded-[1.5rem] p-1 bg-white"
              style={{
                border: "2.5px solid hsl(var(--brand-orange))",
                boxShadow:
                  "0 20px 44px -20px hsl(var(--brand-orange) / 0.35), 0 0 0 8px hsl(var(--brand-orange) / 0.08)",
              }}
            >
              <div className="w-full h-full rounded-[1.25rem] overflow-hidden bg-white">
                <img
                  src={profileAsset.url}
                  alt="Albin George"
                  draggable={false}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-border bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-6 py-4 grid grid-cols-3 gap-6 text-center">
          {[
            { val: "1+ yr", label: "Industry Experience" },
            { val: "9.57", label: "CGPA / 10" },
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
